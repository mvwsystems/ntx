  const data = [
    {
      key:'Garrett_Turbocharger', short:'Turbocharger', title:'Garrett GBC14-200',
      spec:['8–10 psi boost target','5,200 rpm design limit'],
      shots:[['turbo','Garrett turbocharger'],['compressor','Compressor inlet']],
      detail:[
        'With two hunting partners, decoys and a dog on board, you need the motor to pull as you get on plane. That’s the part of the rev range we had in mind when we chose the Garrett GBC14-200.',
        'Exhaust from both cylinders spins the turbine. On the other end of that shaft, the compressor feeds the intercooler. We matched this compact turbo to the 993 cc Vanguard for midrange response and enough airflow to carry the engine to its 5,200 rpm design limit.',
        'Our boost target is 8–10 psi. The test that matters is how quickly it builds with a loaded boat on the water.'
      ]
    },
    {
      key:'Air_To_Water_Charge_Cooler', short:'Intercooler', title:'Air-to-water intercooler',
      spec:['TIG-welded aluminum plenum','Separate air and coolant passages'],
      shots:[['cooler','Intercooler assembly'],['intercoolerSide','Charge pipe and coolant fitting'],['return','Installed side view']],
      detail:[
        'Compressing air heats it. We put the intercooler between the turbo and the intake so the air sheds heat before it reaches the cylinders.',
        'Charge air moves down through the core. Coolant from the front-mounted cooler crosses it in separate passages. Thin metal walls conduct heat between the two streams while keeping them apart.',
        'The engine draws in cooler, denser air. The warmed coolant returns to the 1 L aluminum reservoir.'
      ]
    },
    {
      key:'Front_Heat_Exchanger', short:'Front-mounted cooler', title:'Front-Mounted Cooler',
      spec:['External radiator and fan','Pump outlet to intercooler inlet'],
      shots:[['radiator','Front-mounted cooler'],['fins','Cooler and fan on the engine']],
      detail:[
        'The pump draws coolant from the reservoir and feeds this radiator at the front of the engine. As the liquid passes through the core, the fins spread its heat over a much larger surface.',
        'The fan draws air across those fins, carrying heat away even when the boat is moving slowly. The liquid leaves here at the coolest point in the loop, ready to pick up heat in the intercooler.'
      ]
    },
    {
      key:'Blueprinted_Cylinder_Heads', short:'Stage 2 heads', title:'Stage 2 cylinder heads',
      spec:['CNC-ported intake and exhaust','Three-angle valve seats • MLS gaskets'],
      shots:[['headL','Machined chamber and valves'],['inlet','Port and valve stem'],['outlet','Opposite port'],['pair','NTX Stage 2 head pair']],
      detail:[
        'We start with new Briggs & Stratton Vanguard castings. We CNC-machine the intake and exhaust runners, combustion chambers and spring seats, then deck each head for a flat seal against a multi-layer steel gasket.',
        'On the intake side, we replace the stock seat with a harder one. We cut three angles into each seat to fit the oversized valves. The Manley stainless intake valves and Inconel exhaust valves both have hardened tips.',
        'We shim our springs to set the seat pressure. That keeps the valves following the cam as engine speed climbs and helps each valve close cleanly on every cycle.'
      ]
    },
    {
      key:'Exhaust_Manifold', short:'Exhaust manifold', title:'NTX exhaust manifold',
      spec:['Advanced Metal Manufacturing','Custom stainless exhaust'],
      shots:[['manifold','Manifold runner beneath the turbine'],['run','Turbine flange and runner'],['installed','Manifold behind the exhaust pipe']],
      detail:[
        'Follow the short bend beneath the turbo. That’s where exhaust from the V-twin feeds the turbine. The fit is tight, and every turn in the passage affects how the gas reaches the turbine wheel.',
        'Advanced Metal Manufacturing lets us shape the inside of each bend and the point where the runners meet. We can keep the manifold close to the block and give the exhaust a smooth path through the turn.',
        'We machine the sealing faces and check the fit at the ports. A leak upstream of the turbine costs energy that should be driving the compressor.'
      ]
    },
    {
      key:'Vanguard_993cc_Core_Block', short:'Vanguard core', title:'993 cc Vanguard V-twin',
      spec:['DynoCam 308 grind • 7075 billet pushrods','75–95 hp turbo system target'],
      shots:[['block','Vanguard timing assembly'],['gear','Cam gear detail'],['bank','Valve cover and head on the engine']],
      detail:[
        'We set the timing of the DynoCam 308 to our build specs. Inside the V-twin, 7075 billet aluminum pushrods transfer the cam’s motion to the rocker arms that open each valve.',
        'We tune fuel delivery and ignition timing together. What matters in a boat is how the engine responds as the prop loads up and how it pulls once you’re on plane.',
        'Our goal for the turbo system is 75–95 hp. That range is a design target pending testing.'
      ]
    },
    {
      key:'Coolant_Reservoir', short:'Reservoir & pump', title:'1 L aluminum reservoir',
      spec:['Closed coolant loop','Reservoir → pump → front-mounted cooler'],
      shots:[['tank','1 L aluminum reservoir'],['cap','Filler cap and aluminum tank']],
      detail:[
        'Coolant leaves the intercooler carrying heat from the turbo’s compressed air. It returns to the one-liter tank, where the aluminum walls release some of that heat to the air around the engine.',
        'The pump draws from the reservoir and sends the liquid through the external radiator. The radiator takes out more heat before the coolant reaches the intercooler again.',
        'It’s a closed loop. The same liquid circulates on every pass, so the intercooler stays separate from the muddy water under the boat.'
      ]
    }
  ];
