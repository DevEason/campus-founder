const {Stage}=require('../../lib/engine')
Page({
 onReady(){
  this._alive=true;this.measure()
 },
 measure(){
  if(!this._alive)return
  wx.createSelectorQuery().in(this)
    .select('#terrain').fields({node:true,size:true})
    .select('#actors').fields({node:true,size:true})
    .select('#field').fields({node:true,size:true})
    .select('#spare').fields({node:true,size:true})
    .exec(res=>{
      if(!this._alive)return
      const a=res[0],b=res[2]
      if(!a||!b||!a.node||!b.node||!b.width||!b.height){
        clearTimeout(this._retry)
        this._retry=setTimeout(()=>this.measure(),100)
        return
      }
      if(this._engine)this._engine.resize(b.width,b.height)
      else this._engine=new Stage(a.node,b.node,b.width,b.height,res[1]&&res[1].node,res[3]&&res[3].node)
      if(!this._hidden)this._engine.start()
    })
 },
 onShow(){this._hidden=false;if(this._engine)this._engine.start()},
 onResize(){clearTimeout(this._retry);this._retry=setTimeout(()=>this.measure(),60)},
 onHide(){this._hidden=true;if(this._engine)this._engine.pause()},
 onUnload(){this._alive=false;clearTimeout(this._retry);if(this._engine)this._engine.stop();this._engine=null},
 down(e){if(this._engine)this._engine.down(e)},
 move(e){if(this._engine)this._engine.move(e)},
 up(e){if(this._engine)this._engine.up(e)},
 cancel(){if(this._engine)this._engine.cancel()},
 zoomAt(x,y,scale){if(this._engine)this._engine.zoomAt(x,y,scale)},
 state(){return this._engine&&this._engine.state()}
})

