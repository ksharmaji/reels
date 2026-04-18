const reelsData = [
  {
    isMuted: true,
    username: "tech_guru",
    userProfile: "https://api.dicebear.com/7.x/avataaars/svg?seed=tech",
    caption: "The future of AI is finally here! 🚀 #tech #ai #future",
    video: "./video1.mp4",
    likeCount: 12500,
    isLike: false,
    commentCount: 450,
    shareCount: 1200,
    isFollowed: true
  },
  {
    isMuted: true,
    username: "chef_marina",
    userProfile: "https://api.dicebear.com/7.x/avataaars/svg?seed=chef",
    caption: "3-minute pasta that tastes like Italy 🍝🇮🇹 #cooking #recipes",
    video: "./video2.mp4",
    likeCount: 8900,
    isLike: true,
    commentCount: 120,
    shareCount: 3400,
    isFollowed: false
  },
  {
     isMuted: true,
    username: "wanderlust_sam",
    userProfile: "https://api.dicebear.com/7.x/avataaars/svg?seed=travel",
    caption: "Waking up in the Swiss Alps is a dream. 🏔️✨ #travel #nature",
    video: "./video3.mp4",
    likeCount: 45200,
    isLike: false,
    commentCount: 890,
    shareCount: 15000,
    isFollowed: true
  },
  {
      isMuted: true,
    username: "fitness_edge",
    userProfile: "https://api.dicebear.com/7.x/avataaars/svg?seed=fitness",
    caption: "Don't stop until you're proud. Day 45/90. 💪 #workout #motivation",
    video: "./video4.mp4",
    likeCount: 3100,
    isLike: false,
    commentCount: 55,
    shareCount: 210,
    isFollowed: false
  },
  {
    isMuted: true,
    username: "pixel_art_daily",
    userProfile: "https://api.dicebear.com/7.x/avataaars/svg?seed=art",
    caption: "Digital painting process: Sunset Edition 🎨✍️ #digitalart #procreate",
    video: "./video5.mp4",
    likeCount: 15600,
    isLike: true,
    commentCount: 310,
    shareCount: 890,
    isFollowed: true
  },
  {
    isMuted: true,
    username: "urban_explorer",
    userProfile: "https://api.dicebear.com/7.x/avataaars/svg?seed=city",
    caption: "Hidden rooftop spots in Tokyo you need to see. 🏙️🏮 #tokyo #hiddengems",
    video: "./video6.mp4",
    likeCount: 22800,
    isLike: false,
    commentCount: 640,
    shareCount: 5600,
    isFollowed: false
  },
  {
    isMuted: true,
    username: "comedy_central_fan",
    userProfile: "https://api.dicebear.com/7.x/avataaars/svg?seed=funny",
    caption: "That moment when the coffee kicks in... ☕😂 #relatable #humor",
    video: "./video7.mp4",
    likeCount: 95400,
    isLike: false,
    commentCount: 1200,
    shareCount: 45000,
    isFollowed: true
  },
  {
    isMuted: true,
    username: "minimalist_home",
    userProfile: "https://api.dicebear.com/7.x/avataaars/svg?seed=home",
    caption: "Sunday morning cleaning reset. 🧼🏠 #aesthetic #organization",
    video: "./video8.mp4",
    likeCount: 5200,
    isLike: true,
    commentCount: 98,
    shareCount: 1300,
    isFollowed: false
  },
  {
    isMuted: true,
    username: "code_with_me",
    userProfile: "https://api.dicebear.com/7.x/avataaars/svg?seed=code",
    caption: "Center a div like a pro. Finally. 💻🔥 #codingtips #webdev",
    video: "./video9.mp4",
    likeCount: 7300,
    isLike: false,
    commentCount: 145,
    shareCount: 2800,
    isFollowed: true
  },
  {
    isMuted: true,
    username: "space_updates",
    userProfile: "https://api.dicebear.com/7.x/avataaars/svg?seed=space",
    caption: "New images from the James Webb Telescope just dropped! 🌌🔭 #astronomy",
    video: "./video10.mp4",
    likeCount: 105000,
    isLike: true,
    commentCount: 2400,
    shareCount: 67000,
    isFollowed: true
  }
];

var allReels= document.querySelector('.allReel')

function addData(){
  let sum = ''
reelsData.forEach(function(elem,idx){
  
   
    sum =sum+ `<div class="reel">
                    <video autoplay loop ${elem.isMuted?'muted':''} src="${elem.video}"></video>
                    <div class="mute" id=${idx}>
            <i class="ri-volume-mute-line"></i>
        </div>


                    <div class="bottom">
                        <div class="user">
                            <img src="${elem.userProfile}" alt=""> 
                            <h4>${elem.username}</h4>
                            <button id=${idx} class='follow'>${elem.isFollowed?'unfollow':'follow'}</button>
                        </div>
                        <h2>${elem.caption}</h2>
                    </div>
                    <div class="right">
                        <div id=${idx} class="like">
                            <h4 class = 'like-icon'>${elem.isLike?'<i class=" love ri-heart-3-fill"></i>':'<i class="ri-heart-3-line icon"></i>'}</h4>
                            <h6>${elem.likeCount}</h6>
                        </div><div class="comment">
                           <h4 class = 'comment-icon'><i class="ri-chat-3-line icon"></i></h4>
                            <h6>${elem.commentCount}</h6>
                        </div><div class="share">
                           <h4 class = 'share-icon'><i class="ri-send-plane-fill icon"></i></h4>
                            <h6>${elem.shareCount}</h6>
                        </div><div class="menu">
                          <i class="ri-more-2-fill icon"></i>
                        </div>
                    </div>
                
                </div>`
    
})

allReels.innerHTML = sum
}

addData();
allReels.addEventListener('click',function(dets){
if(dets.target.className == 'like'){
if(!reelsData[dets.target.id].isLike){
  reelsData[dets.target.id].likeCount++
  reelsData[dets.target.id].isLike = true
}else{
  reelsData[dets.target.id].likeCount--
  reelsData[dets.target.id].isLike = false
}
}
addData();

if(dets.target.className == 'follow'){
  if(!reelsData[dets.target.id].isFollowed){
    reelsData[dets.target.id].isFollowed = true
  }else{
    reelsData[dets.target.id].isFollowed = false
  }
  addData();
}
  if(dets.target.className == 'mute'){
  if(!reelsData[dets.target.id].isMuted){
    reelsData[dets.target.id].isMuted = true
  }else{
    reelsData[dets.target.id].isMuted = false
  }
  addData();
}  
})






