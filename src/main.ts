// let addTv = document.getElementById('addTv') as HTMLButtonElement | null;
// let addSpeaker = document.getElementById('addSpeaker') as HTMLButtonElement;
// let addLamp = document.getElementById('addLamp') as HTMLButtonElement | null;
// let clearAll = document.getElementById('clearAll') as HTMLButtonElement | null;
// let deviceList = document.getElementById('deviceList') as HTMLDivElement | null;


// addTv?.addEventListener('click' , () => {
//     console.log('Tv');
// })

// addSpeaker?.addEventListener('click' , () => {
//     console.log('Speaker');
// })

// addLamp?.addEventListener('click' , () => {
//     console.log('Lamp');
// })

// clearAll?.addEventListener('click' , () => {
//     console.log('Clear All');
// })


// interface SmartDevice {
//         title: string;
//         turnOn(): void,
//         turnOff(): void,
//         isOn: boolean;
//     }
//     // i want we back to our project keep increase it to more and more real project add DOM, then add bootstrap (i'll do it by myself)

// /*     let tv = {
//         title: 'Samsung Tv 85 Inhc',
//         turnOn(): void {
//             console.log('turn on');
//         },
//         turnOff(): void {
//             console.log('turn off');
//         },
//     } */

// /*     let speaker = {
//         title: 'JBL',
//         turnOn(): void {
//             console.log('turn on');
//         },
//         turnOff(): void {
//             console.log('turn off');
//         },
//     } */

// /*     let lamp:{} | null
//     lamp = {
//         title: 'led lamp',
//         turnOn(): void {
//             console.log('turn on');
//         },
//         turnOff(): void {
//             console.log('turn off');
//         },
//     } */

//     class Tv implements SmartDevice{
//         title: string;
//         private _channel: number = 0
//         private _isOn: boolean = false;


//         constructor(title: string){
//             this.title = title
//         }

//         get isOn(): boolean {
//             return this._isOn;
//         }

//         set isOn(value: boolean) {
//             this._isOn = value;
//         }

//         turnOn():void{
//             if(!this._isOn) {
//                 this._isOn = true;
//                 console.log(`${this.title} turned ON`);
//             }
//         }

//         turnOff():void{
//             if(this._isOn){
//                 this._isOn = false
//                 console.log(`${this.title} turned OFF`);
//             }
//         }

//         get channel(){
//             return this._channel
//         }

//         set channel(channelN: number) {
//             if(this._isOn){
//                 if((channelN <= 0 || channelN > 100)){
//                     console.log('Invalid chnnel number choose between 1 - 100!');
//                     return;
//                 } else {
//                     this._channel = channelN
//                     console.log(`you change channel to: ${this._channel}`);
//                 }
//             } else {
//                 console.log(`${this.title} is OFF - cannot change chennel!`);
                
//             }
//         }

//     }
 
//      class Speaker implements SmartDevice{
//         title: string;
//         private _play: string = ''
//         private _isOn: boolean = false;

//         constructor(title: string){
//             this.title = title
//         }

//         get isOn(): boolean {
//             return this._isOn;
//         }
//         set isOn(value: boolean) {
//             this._isOn = value;
//         }

//         turnOn():void{
//             if(!this._isOn){
//                 this._isOn = true;
//                 console.log(`${this.title} turned ON`);
//             }
//         }

//         turnOff():void{
//             if(this._isOn){
//                 this._isOn = false                
//                 console.log(`${this.title} turned OFF`);
//             }
//         }

//         get play (){
//             return this._play;
//         }

//         set play (value: string) {
//             if(this.isOn){
//                 if(value === ''){
//                     console.log('invalid you didnt choose anything');
//                     return;
//                 } else if (/\d/.test(value)){
//                     console.log('You cannot put numbers');
//                     return
//                 }
//                 this._play = value
//                 console.log(`You playing ${this._play}`);
//             } else{
//                 console.log(`${this.title} is OFF - cannot play`);
//             }
//         }
//     }

//     class Lamp implements SmartDevice{
//         title: string;
//         private _brightness: number = 0
//         private _isOn: boolean = false;

//         constructor(title: string){
//             this.title = title
//         }

//         get isOn() : boolean {
//             return this._isOn;
//         }

//         set isOn(value: boolean) {
//             this._isOn = value;
//         }

//         turnOn():void{
//             if(!this.isOn){
//                 this._isOn = true;
//                 console.log(`${this.title} turned ON`);
//             }
//         }
        
//         turnOff():void{
//             if(this._isOn){
//                 this._isOn = false;
//                 console.log(`${this.title} turned OFF`);
//             }
//         }

//         get brightness(){
//             return this._brightness
//         }

//         set brightness(value: number){
//             if(this.isOn){
//                 if(value < 0 || value > 100){
//                     console.log('invalid brightness value!');
//                     return;
//                 }
//                 this._brightness = value
//                 console.log(`Brightness set to ${this._brightness}`);
//             } else {
//                 console.log(`${this.title} can't change brightness because it OFF`);
//             }
            
//         }

//     }  

//     class SmartHome {
//     devices: SmartDevice[] = []

//     addDevice(device: SmartDevice): void {
//         this.devices.push(device)
//     }
    
//     activeAll(): void {
//         this.devices.forEach((item) => {
//             if(!item.isOn) {
//                 item.turnOn();
//             }

//             if (item instanceof Tv){
//                 item.channel = 1
//             } 
//             else if (item instanceof Lamp){
//                 item.brightness = 80
//             }
//             else if (item instanceof Speaker){
//                 item.play = 'Eminem';
//             } 
//             console.log("------------------"); 
//         });    
//     }

//     shutdown(): void {
//         this.devices.forEach((item) => {
//             if(item.isOn){
//                 item.turnOff();
//             }
//         })
//     }    
// }

//     let tv1 = new Tv('Tv Living Room');
//     let speaker1 = new Speaker('speaker Living Room');
//     let lamp1 = new Lamp('Lamp Living Room');

//     let smarthome = new SmartHome();
//     smarthome.addDevice(tv1);
//     smarthome.addDevice(speaker1);
//     smarthome.addDevice(lamp1);

//     // Run:
//     smarthome.activeAll(); // --> turn on
//     // smarthome.shutdown(); // -- > turn off

//     // --------------------------

//     // checkings speaker:
//     // speaker1.turnOn()
//     // speaker1.play = 'eminam'
//     // speaker1.turnOff()
//     // speaker1.play = 'eminam'

//     // --------------------------

//     // checkings lamp:
//     // lamp1.turnOn()
//     // lamp1.brightness = 10;
//     // lamp1.turnOff()
//     // lamp1.brightness = 10;
