import React from 'react';
import { Meteor } from 'meteor/meteor';
import { render } from 'react-dom';
import { App } from '/imports/ui/App';


animationLoop=function(){
  console.log(window.scrollY);
  blurPx= Math.min(5,.02*Math.abs(window.scrollY-745))+1;
  document.getElementById("overlayDiv").style.backdropFilter="blur(" + blurPx +"px)";
  window.requestAnimationFrame(animationLoop);
}

Meteor.startup(() => {
  //render(<App/>, document.getElementById('react-target'));

  window.requestAnimationFrame(animationLoop);
  //console.log(document.getElementById("overlayDiv").style.backdropFilter="blur(0px)");
  console.log(window.scrollY);
});
