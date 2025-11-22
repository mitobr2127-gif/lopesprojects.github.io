// Three.js Scene for Hero Section
class ThreeScene {
    constructor() {
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ 
            canvas: document.getElementById('hero-canvas'),
            alpha: true,
            antialias: true 
        });
        
        this.init();
        this.animate();
    }

    init() {
        // Renderer setup
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setClearColor(0x000000, 0);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        // Camera position
        this.camera.position.z = 15;

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
        this.scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0x00ff88, 1);
        directionalLight.position.set(5, 5, 5);
        directionalLight.castShadow = true;
        this.scene.add(directionalLight);

        const pointLight = new THREE.PointLight(0x00ccff, 0.5, 100);
        pointLight.position.set(-5, -5, 5);
        this.scene.add(pointLight);

        // Create floating geometric shapes
        this.createFloatingShapes();

        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());
    }

    createFloatingShapes() {
        this.shapes = [];
        const geometryTypes = [
            new THREE.BoxGeometry(2, 2, 2),
            new THREE.SphereGeometry(1.5, 32, 32),
            new THREE.ConeGeometry(1.5, 3, 32),
            new THREE.TorusGeometry(2, 0.5, 16, 100),
            new THREE.OctahedronGeometry(1.8)
        ];

        for (let i = 0; i < 15; i++) {
            const geometry = geometryTypes[Math.floor(Math.random() * geometryTypes.length)];
            const material = new THREE.MeshPhongMaterial({
                color: new THREE.Color().setHSL(Math.random(), 0.7, 0.6),
                transparent: true,
                opacity: 0.8,
                shininess: 100,
                specular: 0xffffff
            });

            const mesh = new THREE.Mesh(geometry, material);
            
            // Random position
            mesh.position.x = (Math.random() - 0.5) * 30;
            mesh.position.y = (Math.random() - 0.5) * 30;
            mesh.position.z = (Math.random() - 0.5) * 30;
            
            // Random rotation
            mesh.rotation.x = Math.random() * Math.PI;
            mesh.rotation.y = Math.random() * Math.PI;
            
            // Store animation properties
            mesh.userData = {
                speed: {
                    rotation: {
                        x: (Math.random() - 0.5) * 0.02,
                        y: (Math.random() - 0.5) * 0.02,
                        z: (Math.random() - 0.5) * 0.02
                    },
                    float: {
                        x: (Math.random() - 0.5) * 0.005,
                        y: (Math.random() - 0.5) * 0.005,
                        z: (Math.random() - 0.5) * 0.005
                    }
                },
                amplitude: {
                    float: {
                        x: Math.random() * 2,
                        y: Math.random() * 2,
                        z: Math.random() * 2
                    }
                },
                initialPosition: {
                    x: mesh.position.x,
                    y: mesh.position.y,
                    z: mesh.position.z
                }
            };

            this.scene.add(mesh);
            this.shapes.push(mesh);
        }
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        // Animate shapes
        const time = Date.now() * 0.001;

        this.shapes.forEach((mesh, index) => {
            // Rotation
            mesh.rotation.x += mesh.userData.speed.rotation.x;
            mesh.rotation.y += mesh.userData.speed.rotation.y;
            mesh.rotation.z += mesh.userData.speed.rotation.z;

            // Floating motion
            mesh.position.x = mesh.userData.initialPosition.x + 
                Math.sin(time * 0.5 + index) * mesh.userData.amplitude.float.x;
            mesh.position.y = mesh.userData.initialPosition.y + 
                Math.cos(time * 0.3 + index) * mesh.userData.amplitude.float.y;
            mesh.position.z = mesh.userData.initialPosition.z + 
                Math.sin(time * 0.4 + index) * mesh.userData.amplitude.float.z;

            // Pulsing scale
            mesh.scale.x = 1 + Math.sin(time + index) * 0.1;
            mesh.scale.y = 1 + Math.cos(time + index) * 0.1;
            mesh.scale.z = 1 + Math.sin(time * 0.5 + index) * 0.1;
        });

        // Camera movement
        this.camera.position.x = Math.sin(time * 0.1) * 2;
        this.camera.position.y = Math.cos(time * 0.1) * 2;
        this.camera.lookAt(0, 0, 0);

        this.renderer.render(this.scene, this.camera);
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
}

// Initialize Three.js scene when page loads
document.addEventListener('DOMContentLoaded', () => {
    new ThreeScene();
});