angular.module("myApp", []).controller("myCtrl", [
  "$scope",
  "$window",
  "$sce",
  function ($scope, $window, $sce) {
    $scope.items = [
      {
        id: 1,
        tabTitle: "Research Paper",
        title: "SigniVerse Conference Paper",
        badge: "IEEE PDF",
        fileName: "IEEE_SigniVerse_Conference_Paper.pdf",
        url: "./docs/IEEE_SigniVerse_Conference_Paper.pdf",
      },

      {
        id: 2,
        tabTitle: "Research Poster",
        title: "Research Poster",
        badge: "POSTER PDF",
        fileName: "Signiverse_Poster.pdf",
        url: "docs/Signiverse_Poster.pdf",
      },
      {
        id: 3,
        tabTitle: "Documentation",
        title: "Final Documentation",
        badge: "DOCS PDF",
        fileName: "SigniVerse_Final_Documentation.pdf",
        url: "docs/SigniVerse_Final_Documentation.pdf",
      },
    ];

    $scope.teamMembers = [
      {
        id: 1,
        name: "Rama Nedal",
        role: "Signiverse Game developer and designer",
        image: "images/girl_1.png",
        linkedin: "https://www.linkedin.com/in/rama-nedal-181331302/",
      },
      {
        id: 2,
        name: "Farah Alshalalfeh",
        role: "Computer vision and machine learning developer",
        image: "images/girl_2.png",
        linkedin: "https://www.linkedin.com/in/farah-alshalalfeh-a11ab8283/",
      },
      {
        id: 3,
        name: "Eman Wazayfy",
        role: "Signiverse Game developer and designer",
        image: "images/girl_3.png",
        linkedin: "https://www.linkedin.com/in/eman-wazayfy-0aa39b247",
      },
      {
        id: 4,
        name: "Yara Yaghi",
        role: "Computer vision and machine learning developer",
        image: "images/girl_4.png",
        linkedin: "https://www.linkedin.com/in/yara1604/",
      },
    ];

    $scope.competitions = [
      {
        type: "card",
        image: "images/innovateToStart.jpeg",
        interval: 60000,
        badges: [
          { text: "4th Place Winner 🏅", class: "bg-warning text-dark" },
          { text: "150 JOD Prize 💰", class: "bg-success" },
        ],
        title: "Start to Innovate 2026",
        organizerPrefix: "Organized by ",
        organizer: "intaj",
        organizerMiddle: " & ",
        organizerSecondary: "Orange Jordan",
        description:
          "Signiverse achieved 4th place among top innovative projects, recognizing our impact and technology in empowering the community.",
      },
      {
        type: "card",
        image: "images/AIExpo.jpeg",
        interval: 60000,
        badges: [
          { text: "3th Place Winner 🏅", class: "bg-warning text-dark" },
          { text: "50 JOD Prize 💰", class: "bg-success" },
        ],
        title: "IEEE CIS AI Research Contest 2026",
        organizerPrefix: "Organized by ",
        organizer: "IEEE CIS",
        organizerMiddle: "",
        organizerSecondary: "",
        description:
          "Signiverse research paper achieved 3th place overall among universities accross Jordan, recognizing our impact and technology in empowering the community.",
      },
      {
        type: "card",
        image: "images/GJU Event.jpeg",
        interval: 60000,
        badges: [],
        title: "GJU-3030 Competition 🏫",
        organizerPrefix: "Organized by the ",
        organizer:
          "Deanship of Student Affairs - German Jordanian University (GJU)",
        organizerMiddle: "",
        organizerSecondary: "",
        description:
          "Our entire Signiverse team actively engaged in the 30×30 event, pitching our ideas, networking, and representing our project among top university innovators.",
      },
      {
        type: "video",
        title: "Signiverse Demo",
        interval: 120000,
        trustedVideoUrl: $sce.trustAsResourceUrl(
          "https://www.youtube.com/embed/9Ta5vH2VcQQ?autoplay=1&mute=1&controls=1&rel=0",
        ),
      },
    ];
    $scope.workflowSteps = [
      {
        step: 1,
        title: "Launch App",
        description: "Open the Signiverse application.",
        extraClass: "",
      },
      {
        step: 2,
        title: "Select Game",
        description: "Choose a minigame and start playing.",
        extraClass: "",
      },
      {
        step: 3,
        title: "Camera Initialization",
        description:
          "The live device camera and sign target panel open automatically.",
        extraClass: "",
      },
      {
        step: 4,
        title: "Landmark Tracking",
        description:
          "Integrated MediaPipe plugin scans hand & body landmarks in real-time.",
        extraClass: "arch-card",
      },
      {
        step: 5,
        title: "API Request",
        description:
          "Sends processed sequence data as JSON request to FastAPI hosted on Render.",
        extraClass: "",
      },
      {
        step: 6,
        title: "Prediction Output",
        description:
          "FastAPI backend processes the sequence and returns the predicted sign.",
        extraClass: "",
      },
    ];

    $scope.finalVerification = {
      step: 7,
      title: "Verification & Gamification Loop",
      match: {
        badge: "Match Correct ✅",
        text: "Player receives instant correct sign feedback, progresses in the game, and gets stars.",
      },
      mismatch: {
        badge: "Mismatch ❌",
        text: "Player gets feedback to try again and cannot progress until performed correctly.",
      },
    };
    $scope.selectedTab = $scope.items[0];

    $scope.selectTab = function (item) {
      $scope.selectedTab = item;
    };

    $scope.getTrustedUrl = function (url) {
      return url ? $sce.trustAsResourceUrl(url) : "";
    };
    $scope.activeIndex = 0;

    $scope.goToSlide = function (index) {
      $scope.activeIndex = index;
    };

    $scope.nextSlide = function () {
      $scope.activeIndex =
        ($scope.activeIndex + 1) % $scope.competitions.length;
    };

    $scope.prevSlide = function () {
      $scope.activeIndex =
        ($scope.activeIndex - 1 + $scope.competitions.length) %
        $scope.competitions.length;
    };

    //----------
  },
]);
