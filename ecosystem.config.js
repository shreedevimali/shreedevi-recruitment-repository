 module.exports = {
  apps: [
  {
        script: "java",
        args: "-jar recruitment-1.0.0.jar",
        cwd: "/opt/workspace/workspace/recruitment-test/shreedevi-recruitment-repository/backend/target",
        instances: 1,
        autorestart: true,
        watch: false
        },
        
       ]
   };   


