// Asset: packing_tape_gun | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Industrial-grade handheld packing tape dispenser with spinning tape roll, knurled rubber roller, serrated steel blade, and optional showcase plinth.

export const meta = {
    id: 'packing_tape_gun',
    name: 'Industrial Packing Tape Gun',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_tool', 'rotary_dispenser'],
    sceneTags: ['tape_gun', 'warehouse', 'packing', 'tool', 'ecommerce', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 34, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_red', options: ['safety_red', 'warehouse_cobalt', 'hivis_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rollFill: { type: 'number', group: 'proportion', default: 0.85, min: 0.55, max: 1.0, step: 0.05 },
        hasBladeGuard: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Safety Red Hero',
            values: { colorway: 'safety_red', accentColor: '', rollFill: 0.85, hasBladeGuard: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Tool',
            values: { colorway: 'warehouse_cobalt', accentColor: '', rollFill: 0.55, hasBladeGuard: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Full-Roll Pro Display',
            values: { colorway: 'hivis_amber', accentColor: '', rollFill: 1.0, hasBladeGuard: true, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift LED Mode',
            values: { colorway: 'warehouse_cobalt', accentColor: '#00E5FF', rollFill: 0.8, hasBladeGuard: true, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Blade Express',
            values: { colorway: 'safety_red', accentColor: '#FF9E2C', rollFill: 0.7, hasBladeGuard: false, hasPedestal: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cardboard_shipping_box', 'utility_box_cutter', 'barcode_hand_scanner', 'digital_parcel_scale'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_red', 'warehouse_cobalt', 'hivis_amber'], 'safety_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rollFill = clamp(options.rollFill, 0.55, 1.0, 0.85);
    const hasBladeGuard = options.hasBladeGuard !== undefined ? Boolean(options.hasBladeGuard) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, rollFill, hasBladeGuard, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        safety_red: { body: '#C93B4B', trim: '#2A2F38', tape: '#D9A86C', guard: '#8FD3F4', glow: '#FF9E2C', plinth: '#252A34' },
        warehouse_cobalt: { body: '#2F6FD6', trim: '#262C36', tape: '#E0B97A', guard: '#9AE0FA', glow: '#00E5FF', plinth: '#232833' },
        hivis_amber: { body: '#E09222', trim: '#282C33', tape: '#CFA068', guard: '#A6DFF7', glow: '#3FB950', plinth: '#2A2724' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = 0.11 * S;
    const baseY = hasPedestal ? plinthH + 0.055 * S : 0.0;
    const tapeW = 0.22 * S;
    const innerHalfX = tapeW * 0.5 + 0.016 * S;
    const plateT = 0.026 * S;
    const outerHalfX = innerHalfX + plateT;
    const rCoreInner = 0.112 * S;
    const rCoreOuter = 0.136 * S;
    const rRollOuter = rCoreOuter + (0.042 + 0.132 * rollFill) * S;

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH,
        plinthD: 1.02 * S,
        baseY,
        tapeW,
        innerHalfX,
        plateT,
        outerHalfX,
        rCoreInner,
        rCoreOuter,
        rRollOuter,
        hubY: baseY + 0.65 * S,
        hubZ: -0.05 * S,
        rollerY: baseY + 0.30 * S,
        rollerZ: 0.40 * S,
        rRoller: 0.068 * S,
        guideY: baseY + 0.36 * S,
        guideZ: 0.22 * S,
        cutterY: baseY + 0.49 * S,
        cutterZ: 0.46 * S,
        guardPivotY: baseY + 0.545 * S,
        guardPivotZ: 0.41 * S,
        gripCenterY: baseY + 0.21 * S,
        gripCenterZ: -0.22 * S,
        rDial: 0.072 * S,
        smooth: roleProfile.smoothness
    });

    const matChassis = makeMat('mat_gun_chassis', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.55, weathering: 'subtle'
    });
    const matRubber = makeMat('mat_gun_rubber', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_gun_steel', 'metal_hardware', {
        color: '#C2CCD6', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_gun_dark_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matTape = makeMat('mat_packing_tape', 'cloth_accent', {
        color: pal.tape, roughness: 0.14, metalness: 0.06, hdrClearcoat: 0.80
    });
    const matCardboard = makeMat('mat_tape_core', 'wood_natural', {
        color: '#A67C52', roughness: 0.84, metalness: 0.02, microKind: 'cork'
    });
    const matGuard = makeMat('mat_blade_guard', 'glass_clear', {
        color: pal.guard, roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matPlinth = makeMat('mat_gun_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_gun_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gun_chassis) matByName.mat_gun_chassis.color.set(p.body);
        if (matByName.mat_gun_rubber) matByName.mat_gun_rubber.color.set(p.trim);
        if (matByName.mat_packing_tape) matByName.mat_packing_tape.color.set(p.tape);
        if (matByName.mat_blade_guard) matByName.mat_blade_guard.color.set(p.guard);
        if (matByName.mat_gun_plinth) matByName.mat_gun_plinth.color.set(p.plinth);
        if (matByName.mat_gun_led) {
            matByName.mat_gun_led.color.set(g);
            setDayEmissive(matByName.mat_gun_led, g, 0.28);
            setNightEmissive(matByName.mat_gun_led, g, 1.45);
        }
    });

    const gunRoot = markNamedPart(mountPivotAtLocal('gun_body_pivot', animGroup, [0, 0, 0], {
        role: 'root_body', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));

    // 1. Twin Sculpted Side Cheek Plates (stamped enamel steel chassis)
    const cheekPts = [
        [-0.26 * S, L.baseY + 0.36 * S],
        [-0.24 * S, L.baseY + 0.72 * S],
        [0.03 * S, L.baseY + 0.77 * S],
        [0.28 * S, L.baseY + 0.61 * S],
        [0.47 * S, L.baseY + 0.52 * S],
        [0.47 * S, L.baseY + 0.23 * S],
        [0.24 * S, L.baseY + 0.21 * S],
        [-0.02 * S, L.baseY + 0.35 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(cheekPts, L.plateT, 0.008 * S, { axis: 'x', cornerRadius: 0.028 * S, bevelSegments: 2 }),
        0.10
    );
    const cheekL = markNamedPart(makeMesh('chassis_cheek_l', cheekGeo, matChassis));
    cheekL.position.set(L.innerHalfX + L.plateT * 0.5, 0, 0);
    const cheekR = markNamedPart(makeMesh('chassis_cheek_r', cheekGeo, matChassis));
    cheekR.position.set(-(L.innerHalfX + L.plateT * 0.5), 0, 0);
    gunRoot.add(cheekL, cheekR);
    cheekGeo.dispose();

    // Recessed structural flank ribs on both +X and -X cheeks
    const flankRecessL = makeMesh('cheek_recess_l', makeRecessedPanel(0.024 * S, 0.16 * S, 0.34 * S, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: '+x' }), matDarkIron);
    flankRecessL.position.set(L.outerHalfX - 0.004 * S, L.baseY + 0.44 * S, 0.18 * S);
    const flankRecessR = makeMesh('cheek_recess_r', makeRecessedPanel(0.024 * S, 0.16 * S, 0.34 * S, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: '-x' }), matDarkIron);
    flankRecessR.position.set(-(L.outerHalfX - 0.004 * S), L.baseY + 0.44 * S, 0.18 * S);
    gunRoot.add(flankRecessL, flankRecessR);

    // Side decals (brand nameplate on +X, loading guide on -X)
    const matSideBrand = makeCanvasDecal('mat_gun_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PACK-PRO 50', w * 0.5, h * 0.46, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('HEAVY DUTY 2" DISPENSER', w * 0.5, h * 0.76, w - 64);
    }, { width: 512, height: 224 });
    mountSurfaceDecal('cheek_brand_decal_l', flankRecessL, matSideBrand, [0.27 * S, 0.11 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: gunRoot
    });

    const matSideDiagram = makeCanvasDecal('mat_gun_diagram_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.30, h * 0.48, 52, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.30, h * 0.72);
        ctx2d.lineTo(w * 0.62, h * 0.72);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('FEED PATH ->', w - 34, h * 0.34, w * 0.46);
    }, { width: 512, height: 224 });
    mountSurfaceDecal('cheek_diagram_decal_r', flankRecessR, matSideDiagram, [0.27 * S, 0.11 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: gunRoot
    });

    // 2. Cross-Frame Bridges, Top Spine & LED Tension Indicator
    const spanW = L.innerHalfX * 2 + 0.020 * S;
    const spineBridge = markNamedPart(makeMesh('chassis_spine_bridge', makeRoundedBox(spanW, 0.068 * S, 0.30 * S, 0.016 * S, 2, L.smooth), matChassis));
    spineBridge.position.set(0, L.baseY + 0.56 * S, 0.25 * S);
    spineBridge.rotation.x = 0.42;
    const throatBar = makeMesh('chassis_throat_bar', makeRoundedBox(spanW, 0.065 * S, 0.14 * S, 0.014 * S, 2, L.smooth), matDarkIron);
    throatBar.position.set(0, L.baseY + 0.35 * S, -0.10 * S);
    const cutterBeam = makeMesh('chassis_cutter_beam', makeRoundedBox(spanW, 0.052 * S, 0.085 * S, 0.012 * S, 2, L.smooth), matDarkIron);
    cutterBeam.position.set(0, L.cutterY, L.cutterZ - 0.03 * S);
    gunRoot.add(spineBridge, throatBar, cutterBeam);

    // Recessed LED alignment bar on top spine
    const ledHousing = makeMesh('spine_led_housing', makeRoundedBox(0.14 * S, 0.026 * S, 0.048 * S, 0.008 * S, 2, 2.5), matDarkIron);
    ledHousing.position.set(0, L.baseY + 0.615 * S, 0.21 * S);
    ledHousing.rotation.x = 0.42;
    const ledLens = markNamedPart(makeMesh('spine_led_lens', makeRoundedBox(0.105 * S, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.5), matGlow, false));
    ledLens.position.set(0, L.baseY + 0.628 * S, 0.218 * S);
    ledLens.rotation.x = 0.42;
    gunRoot.add(ledHousing, ledLens);

    // 3. Ergonomic Pistol Grip & Trigger-Guard Loop
    const gripPts = [
        [-0.31 * S, L.baseY + 0.01 * S],
        [-0.34 * S, L.baseY + 0.18 * S],
        [-0.25 * S, L.baseY + 0.40 * S],
        [-0.08 * S, L.baseY + 0.40 * S],
        [-0.12 * S, L.baseY + 0.29 * S],
        [-0.10 * S, L.baseY + 0.23 * S],
        [-0.14 * S, L.baseY + 0.16 * S],
        [-0.12 * S, L.baseY + 0.10 * S],
        [-0.17 * S, L.baseY + 0.01 * S]
    ];
    const gripCore = markNamedPart(makeMesh(
        'pistol_grip_core',
        makeBeveledExtrude(gripPts, 0.145 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2 }),
        matRubber
    ));
    const gripHeelCap = makeMesh('pistol_grip_heel', makeRoundedBox(0.162 * S, 0.048 * S, 0.17 * S, 0.016 * S, 2, L.smooth), matChassis);
    gripHeelCap.position.set(0, L.baseY + 0.026 * S, -0.24 * S);
    const gripCollar = makeMesh('pistol_grip_collar', makeRoundedBox(0.185 * S, 0.056 * S, 0.21 * S, 0.014 * S, 2, L.smooth), matChassis);
    gripCollar.position.set(0, L.baseY + 0.375 * S, -0.17 * S);
    const lanyardLoop = makeMesh('grip_lanyard_loop', new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 16), matSteel);
    lanyardLoop.position.set(0, L.baseY + 0.052 * S, -0.325 * S);
    lanyardLoop.rotation.y = Math.PI * 0.5;
    gunRoot.add(gripCore, gripHeelCap, gripCollar, lanyardLoop);

    // Side rubber grip inlays & front knuckle guard strut
    const gripPadGeo = makeRoundedBox(0.022 * S, 0.25 * S, 0.095 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`grip_inlay_${sx > 0 ? 'l' : 'r'}`, gripPadGeo, matDarkIron);
        pad.position.set(sx * 0.072 * S, L.baseY + 0.19 * S, -0.225 * S);
        pad.rotation.x = 0.22;
        gunRoot.add(pad);
    }
    gripPadGeo.dispose();

    const guardStrut = makeStrutBetween('grip_finger_guard', [0, L.baseY + 0.04 * S, -0.15 * S], [0, L.baseY + 0.25 * S, 0.04 * S], 0.018 * S, matChassis, { embed: 0.018 * S, parent: gunRoot });
    const guardTopStrut = makeStrutBetween('grip_guard_top', [0, L.baseY + 0.25 * S, 0.04 * S], [0, L.baseY + 0.34 * S, -0.04 * S], 0.018 * S, matChassis, { embed: 0.018 * S, parent: gunRoot });
    void guardStrut;
    void guardTopStrut;

    // 4. Static Tape Hub Axle & Articulated Spinning Tape Roll (`tape_roll_pivot`)
    const hubAxleGeo = makeLatheProfile([
        [0, -L.outerHalfX - 0.01 * S],
        [0.048 * S, -L.outerHalfX - 0.01 * S],
        [0.048 * S, -L.innerHalfX],
        [L.rCoreInner - 0.004 * S, -L.innerHalfX],
        [L.rCoreInner - 0.004 * S, L.innerHalfX],
        [0.048 * S, L.innerHalfX],
        [0.048 * S, L.outerHalfX + 0.01 * S],
        [0, L.outerHalfX + 0.01 * S]
    ], 24);
    const hubAxle = markNamedPart(makeMesh('tape_hub_spindle', hubAxleGeo, matDarkIron));
    hubAxle.rotation.z = -Math.PI * 0.5;
    hubAxle.position.set(0, L.hubY, L.hubZ);
    gunRoot.add(hubAxle);
    hubAxleGeo.dispose();

    const tapeRollPivot = markNamedPart(mountPivotAtLocal('tape_roll_pivot', gunRoot, [0, L.hubY, L.hubZ], {
        role: 'tape_reel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const halfTW = L.tapeW * 0.5;
    const coreRingGeo = makeLatheProfile([
        [L.rCoreInner, -halfTW],
        [L.rCoreOuter, -halfTW],
        [L.rCoreOuter, halfTW],
        [L.rCoreInner, halfTW],
        [L.rCoreInner, -halfTW]
    ], 28);
    const coreRing = markNamedPart(makeMesh('tape_cardboard_core', coreRingGeo, matCardboard));
    coreRing.rotation.z = -Math.PI * 0.5;
    tapeRollPivot.add(coreRing);
    coreRingGeo.dispose();

    const tapeHalfW = halfTW - 0.004 * S;
    const bev = 0.008 * S;
    const tapeGeo = makeLatheProfile([
        [L.rCoreOuter - 0.002 * S, -tapeHalfW],
        [L.rRollOuter - bev, -tapeHalfW],
        [L.rRollOuter, -tapeHalfW + bev],
        [L.rRollOuter, tapeHalfW - bev],
        [L.rRollOuter - bev, tapeHalfW],
        [L.rCoreOuter - 0.002 * S, tapeHalfW],
        [L.rCoreOuter - 0.002 * S, -tapeHalfW]
    ], 32);
    const tapeRollMesh = markNamedPart(makeMesh('packing_tape_roll', tapeGeo, matTape));
    tapeRollMesh.rotation.z = -Math.PI * 0.5;
    tapeRollPivot.add(tapeRollMesh);
    tapeGeo.dispose();

    // Index markers on tape core so spin is visibly readable
    const coreTabGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        for (const sx of [-1, 1]) {
            const tab = makeMesh(`core_lug_${sx > 0 ? 'l' : 'r'}_${i}`, coreTabGeo, matSteel);
            tab.position.set(sx * (halfTW - 0.006 * S), Math.cos(ang) * (L.rCoreInner + 0.011 * S), Math.sin(ang) * (L.rCoreInner + 0.011 * S));
            tapeRollPivot.add(tab);
        }
    }
    coreTabGeo.dispose();

    // 5. Tension Brake Dial (`tension_dial_pivot` on +X) & Hex Cap on -X
    const dialPivot = markNamedPart(mountPivotAtLocal('tension_dial_pivot', gunRoot, [L.outerHalfX + 0.014 * S, L.hubY, L.hubZ], {
        role: 'tension_knob', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-180, 180] }
    }));
    const dialGeo = makeLatheProfile([
        [0, 0],
        [L.rDial, 0],
        [L.rDial, 0.038 * S],
        [L.rDial * 0.78, 0.052 * S],
        [0, 0.052 * S]
    ], 18);
    const dialBody = makeMesh('tension_dial_body', dialGeo, matRubber);
    dialBody.rotation.z = -Math.PI * 0.5;
    dialPivot.add(dialBody);
    dialGeo.dispose();

    const dialFinGeo = makeRoundedBox(0.044 * S, L.rDial * 1.85, 0.022 * S, 0.006 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`tension_dial_rib_${i}`, dialFinGeo, matDarkIron);
        fin.position.set(0.026 * S, 0, 0);
        fin.rotation.x = (i * Math.PI) / 3;
        dialPivot.add(fin);
    }
    dialFinGeo.dispose();

    const dialCap = makeMesh('tension_dial_cap', new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.016 * S, 6), matSteel);
    dialCap.rotation.z = -Math.PI * 0.5;
    dialCap.position.set(0.052 * S, 0, 0);
    dialPivot.add(dialCap);

    const rearAxleBolt = makeMesh('hub_rear_bolt_r', new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.028 * S, 6), matSteel);
    rearAxleBolt.rotation.z = Math.PI * 0.5;
    rearAxleBolt.position.set(-(L.outerHalfX + 0.012 * S), L.hubY, L.hubZ);
    gunRoot.add(rearAxleBolt);

    // 6. Static Guide Bar, Knurled Application Roller (`roller_pivot`) & Wiper Flap
    const guideBar = makeStrutBetween('tape_guide_bar', [-(L.outerHalfX + 0.006 * S), L.guideY, L.guideZ], [L.outerHalfX + 0.006 * S, L.guideY, L.guideZ], 0.020 * S, matSteel, { embed: 0.006 * S, parent: gunRoot });
    void guideBar;

    const rollerPivot = markNamedPart(mountPivotAtLocal('roller_pivot', gunRoot, [0, L.rollerY, L.rollerZ], {
        role: 'application_roller', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 32, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rollHalfW = L.tapeW * 0.5 + 0.004 * S;
    const rollerGeo = makeLatheProfile([
        [0, -L.outerHalfX - 0.008 * S],
        [0.022 * S, -L.outerHalfX - 0.008 * S],
        [0.022 * S, -rollHalfW],
        [L.rRoller, -rollHalfW],
        [L.rRoller, -rollHalfW * 0.45],
        [L.rRoller * 0.90, -rollHalfW * 0.38],
        [L.rRoller * 0.90, -rollHalfW * 0.22],
        [L.rRoller, -rollHalfW * 0.15],
        [L.rRoller, rollHalfW * 0.15],
        [L.rRoller * 0.90, rollHalfW * 0.22],
        [L.rRoller * 0.90, rollHalfW * 0.38],
        [L.rRoller, rollHalfW * 0.45],
        [L.rRoller, rollHalfW],
        [0.022 * S, rollHalfW],
        [0.022 * S, L.outerHalfX + 0.008 * S],
        [0, L.outerHalfX + 0.008 * S]
    ], 24);
    const rollerDrum = markNamedPart(makeMesh('application_roller_drum', rollerGeo, matRubber));
    rollerDrum.rotation.z = -Math.PI * 0.5;
    rollerPivot.add(rollerDrum);
    rollerGeo.dispose();

    const treadGeo = makeRoundedBox(rollHalfW * 1.92, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI * 2) / 8;
        const tread = makeMesh(`roller_tread_${i}`, treadGeo, matDarkIron);
        tread.position.set(0, Math.cos(ang) * (L.rRoller - 0.002 * S), Math.sin(ang) * (L.rRoller - 0.002 * S));
        tread.rotation.x = ang;
        rollerPivot.add(tread);
    }
    treadGeo.dispose();

    // Flexible polymer wiper flap pressing tape onto roller
    const wiperFlap = markNamedPart(makeMesh('tape_wiper_flap', makeRoundedBox(L.tapeW * 0.94, 0.018 * S, 0.145 * S, 0.005 * S, 2, 2.4), matChassis));
    wiperFlap.position.set(0, L.rollerY - 0.072 * S, L.rollerZ - 0.095 * S);
    wiperFlap.rotation.x = 0.24;
    gunRoot.add(wiperFlap);

    // 7. Trailing Packing Tape Strip (feeding from roll -> guide bar -> roller -> cutter)
    const stripPts = [
        [0, L.hubY - L.rRollOuter * 0.88, L.hubZ + L.rRollOuter * 0.42],
        [0, L.guideY - 0.026 * S, L.guideZ],
        [0, L.rollerY + L.rRoller + 0.006 * S, L.rollerZ - 0.02 * S],
        [0, L.cutterY - 0.042 * S, L.cutterZ + 0.018 * S]
    ];
    const tapeStripGeo = makeTaperedTube(stripPts, L.tapeW * 0.46, 20, 6, {
        profile: 'strap', aspect: 0.06, widthHint: [1, 0, 0]
    });
    const tapeStrip = markNamedPart(makeMesh('trailing_tape_strip', tapeStripGeo, matTape, false));
    gunRoot.add(tapeStrip);
    tapeStripGeo.dispose();

    // 8. Serrated Stainless Steel Cutter Blade
    const bladeCarrier = markNamedPart(makeMesh('cutter_blade_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.tapeW + 0.016 * S, 0.055 * S, 0.014 * S, 0.003 * S, 2, 2.5), 0.16), matSteel));
    bladeCarrier.position.set(0, L.cutterY, L.cutterZ + 0.016 * S);
    bladeCarrier.rotation.x = -0.35;
    gunRoot.add(bladeCarrier);

    const toothPts = [
        [-0.012 * S, 0],
        [0.012 * S, 0],
        [0, 0.024 * S]
    ];
    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(toothPts, 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }), 0.16);
    const toothCount = 8;
    const toothSpan = L.tapeW * 0.86;
    for (let i = 0; i < toothCount; i++) {
        const tx = -toothSpan * 0.5 + (i / (toothCount - 1)) * toothSpan;
        const tooth = makeMesh(`cutter_tooth_${i}`, toothGeo, matSteel);
        tooth.position.set(tx, L.cutterY + 0.020 * S, L.cutterZ + 0.024 * S);
        tooth.rotation.x = 1.22;
        gunRoot.add(tooth);
    }
    toothGeo.dispose();

    // Domed structural rivets on both cheeks
    const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    const rivetCoords = [
        [L.baseY + 0.40 * S, -0.16 * S],
        [L.baseY + 0.68 * S, -0.18 * S],
        [L.baseY + 0.56 * S, 0.24 * S],
        [L.baseY + 0.48 * S, 0.42 * S],
        [L.baseY + 0.28 * S, 0.25 * S]
    ];
    for (const sx of [-1, 1]) {
        for (const [idx, [ry, rz]] of rivetCoords.entries()) {
            const riv = makeMesh(`chassis_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.outerHalfX + 0.002 * S), ry, rz);
            gunRoot.add(riv);
        }
    }
    rivetGeo.dispose();

    // 9. Optional Hinged Translucent Safety Blade Guard (`blade_guard_pivot`)
    if (hasBladeGuard) {
        const guardPivot = markNamedPart(mountPivotAtLocal('blade_guard_pivot', gunRoot, [0, L.guardPivotY, L.guardPivotZ], {
            role: 'safety_guard', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 12] }
        }));
        const guardOffset = makeOffsetGroup(guardPivot, 'blade_guard_offset', { rot: [-0.22, 0, 0] });

        const guardShield = markNamedPart(makeMesh('blade_guard_shield', makeRoundedBox(L.tapeW + 0.036 * S, 0.042 * S, 0.115 * S, 0.010 * S, 2, 2.4), matGuard, false));
        guardShield.position.set(0, 0.012 * S, 0.068 * S);
        const guardLip = makeMesh('blade_guard_lip', makeRoundedBox(L.tapeW + 0.040 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.4), matChassis);
        guardLip.position.set(0, -0.004 * S, 0.122 * S);
        guardOffset.add(guardShield, guardLip);

        for (const sx of [-1, 1]) {
            const ear = makeMesh(`blade_guard_ear_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.044 * S, 0.068 * S, 0.006 * S, 2, 2.3), matDarkIron);
            ear.position.set(sx * (L.outerHalfX + 0.008 * S), 0.004 * S, 0.024 * S);
            guardOffset.add(ear);
        }
    }

    // 10. Optional Showcase Display Pedestal + Cradle Arms + Spec Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0.06 * S);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.10 * S, 0.024 * S, 0.10 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
                foot.position.set(sx * (L.plinthW * 0.40), 0.012 * S, 0.06 * S + sz * (L.plinthD * 0.40));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Rear grip cradle & front roller cradle (zero-floating physical contact)
        const rearCradle = makeMesh('plinth_rear_cradle', makeRoundedBox(0.22 * S, 0.082 * S, 0.22 * S, 0.016 * S, 2, 2.4), matDarkIron);
        rearCradle.position.set(0, L.plinthH + 0.032 * S, -0.24 * S);
        const frontPillar = makeMesh('plinth_front_pillar', makeRoundedBox(0.18 * S, 0.24 * S, 0.14 * S, 0.018 * S, 2, 2.4), matDarkIron);
        frontPillar.position.set(0, L.plinthH + 0.11 * S, 0.27 * S);
        const frontCradle = makeMesh('plinth_front_saddle', makeRoundedBox(0.28 * S, 0.044 * S, 0.18 * S, 0.012 * S, 2, 2.4), matRubber);
        frontCradle.position.set(0, L.plinthH + 0.225 * S, 0.27 * S);
        animGroup.add(rearCradle, frontPillar, frontCradle);

        // Front spec plaque mounted strictly via mountOnBounds + mountSurfaceDecal
        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.36 * S, 0.086 * S, 0.042 * S, 0.010 * S, 2, 2.6), matSteel));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_gun_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('PACKING TAPE GUN', w * 0.5, h * 0.46, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('50MM INDUSTRIAL SERIES', w * 0.5, h * 0.78, w - 48);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
            nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.062 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // Sockets & Colliders
    addSocket('label_anchor', animGroup, [0, L.hubY + L.rRollOuter + 0.14 * S, L.hubZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', gunRoot, [0, L.gripCenterY, L.gripCenterZ], [0, 0, 0], { provides: 'tool' });

    addAutoCollider(gunRoot, { name: 'col_tape_gun_body', type: 'box', parentNode: gunRoot, layer: 'prop' });
    if (hasPedestal) {
        addAutoCollider(animGroup, { name: 'col_tape_gun_full', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}