// Asset: rotating_wheel_ride | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi carnival rotating Ferris wheel ride with twin A-frame towers, Z-spinning wheel & gondolas, boarding deck, welcome marquee, and optional ticket booth.

export const meta = {
    id: 'rotating_wheel_ride',
    name: 'Rotating Wheel Ride',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_ride', 'carnival_landmark', 'night_lights'],
    sceneTags: ['ferris_wheel', 'rotating_wheel', 'ride', 'carnival', 'amusement', 'diorama'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carnival_red', options: ['carnival_red', 'boardwalk_teal', 'royal_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gondolaCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        hasTicketBooth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carnival Classic Wheel', values: { colorway: 'carnival_red', accentColor: '', gondolaCount: 8, hasTicketBooth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 6-Pod Wheel', values: { colorway: 'boardwalk_teal', accentColor: '', gondolaCount: 6, hasTicketBooth: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 12-Pod Wheel', values: { colorway: 'royal_gold', accentColor: '', gondolaCount: 12, hasTicketBooth: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Carnival Glow', values: { colorway: 'carnival_red', accentColor: '#FF9E2C', gondolaCount: 10, hasTicketBooth: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Boardwalk Wheel', values: { colorway: 'boardwalk_teal', accentColor: '#00E5FF', gondolaCount: 8, hasTicketBooth: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['carousel_pavilion', 'carnival_ticket_kiosk', 'boardwalk_lamp_post', 'popcorn_vendor_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFlaredRoof, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carnival_red', 'boardwalk_teal', 'royal_gold'], 'carnival_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gondolaCount = clampInt(options.gondolaCount, 6, 12, 8);
    const hasTicketBooth = options.hasTicketBooth !== undefined ? Boolean(options.hasTicketBooth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, gondolaCount, hasTicketBooth, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carnival_red: { tower: '#FFF6E5', wheel: '#C93B4B', cabinA: '#C93B4B', cabinB: '#2F6FD6', brass: '#D4A24C', wood: '#9C6B3F', plinth: '#525964', awning: '#C93B4B', glow: '#FF9E2C' },
        boardwalk_teal: { tower: '#EEF5FB', wheel: '#268C8C', cabinA: '#268C8C', cabinB: '#E8834A', brass: '#C9A45C', wood: '#A87C4F', plinth: '#4A5563', awning: '#268C8C', glow: '#00E5FF' },
        royal_gold: { tower: '#2F3A52', wheel: '#D4A24C', cabinA: '#2F6FD6', cabinB: '#C93B4B', brass: '#E2B857', wood: '#8B5E34', plinth: '#3B424D', awning: '#2F6FD6', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.carnival_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gondolaCount,
        hasTicketBooth,
        plinthW: 8.4 * S,
        plinthH: 0.36 * S,
        plinthD: 5.2 * S,
        deckW: 5.0 * S,
        deckH: 0.26 * S,
        deckD: 3.1 * S,
        wheelZ: -0.15 * S,
        axleY: 4.35 * S,
        rWheel: 3.0 * S,
        rInner: 1.88 * S,
        rHub: 0.44 * S,
        rAxle: 0.14 * S,
        rimHalfZ: 0.52 * S,
        towerHalfZ: 1.04 * S,
        towerFootX: 1.92 * S,
        archZ: 2.08 * S,
        archH: 2.30 * S,
        boothX: -3.15 * S,
        boothZ: 1.15 * S,
        boothW: 1.36 * S,
        boothH: 1.72 * S,
        boothD: 1.16 * S,
        deckTopY: 0.61 * S,
        marqueeTopY: 3.00 * S
    });

    const matPlinth = makeMat('mat_ride_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset });
    const matWood = makeMat('mat_ride_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matTower = makeMat('mat_ride_tower', 'metal_hardware', { color: pal.tower, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_ride_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matDarkIron = makeMat('mat_ride_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84 });
    const matWheel = makeMat('mat_ride_wheel', 'primary_surface', { color: pal.wheel, roughness: 0.36, metalness: 0.42, hdrMetalness: 0.78, aoAxis: 'radial_z' });
    const matWheelBrass = makeMat('mat_ride_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matCabinA = makeMat('mat_ride_cabin_a', 'primary_surface', { color: pal.cabinA, roughness: 0.44, metalness: 0.06, aoAxis: 'radial_z' });
    const matCabinB = makeMat('mat_ride_cabin_b', 'secondary_trim', { color: pal.cabinB, roughness: 0.44, metalness: 0.06, aoAxis: 'radial_z' });
    const matGlass = makeMat('mat_ride_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.65, depthWrite: false, aoAxis: 'radial_z' });
    const matAwning = makeMat('mat_ride_awning', 'cloth_accent', { color: pal.awning, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_ride_lights', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08, aoAxis: 'radial_z',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carnival_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ride_plinth) matByName.mat_ride_plinth.color.set(p.plinth);
        if (matByName.mat_ride_wood) matByName.mat_ride_wood.color.set(p.wood);
        if (matByName.mat_ride_tower) matByName.mat_ride_tower.color.set(p.tower);
        if (matByName.mat_ride_brass) matByName.mat_ride_brass.color.set(p.brass);
        if (matByName.mat_ride_wheel) matByName.mat_ride_wheel.color.set(p.wheel);
        if (matByName.mat_ride_wheel_brass) matByName.mat_ride_wheel_brass.color.set(p.brass);
        if (matByName.mat_ride_cabin_a) matByName.mat_ride_cabin_a.color.set(p.cabinA);
        if (matByName.mat_ride_cabin_b) matByName.mat_ride_cabin_b.color.set(p.cabinB);
        if (matByName.mat_ride_awning) matByName.mat_ride_awning.color.set(p.awning);
        if (matByName.mat_ride_lights) {
            matByName.mat_ride_lights.color.set(g);
            setDayEmissive(matByName.mat_ride_lights, g, 0.30);
            setNightEmissive(matByName.mat_ride_lights, g, 1.55);
        }
    });

    // Primary Base: Plinth & Boardwalk Boarding Deck
    const plinth = markNamedPart(makeMesh('ride_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.5), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deck = markNamedPart(makeMesh('ride_boarding_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.5), matWood));
    deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.01 * S, L.wheelZ);
    animGroup.add(deck);

    // Front Boarding Stairs (non-overlapping stepped slabs)
    const stairStepH = (L.deckTopY - L.plinthH) / 3;
    const stairZ0 = L.wheelZ + L.deckD * 0.5;
    for (let si = 0; si < 2; si++) {
        const sh = stairStepH * (2 - si);
        const step = makeMesh(`ride_boarding_step_${si + 1}`, makeRoundedBox(1.56 * S, sh, 0.24 * S, 0.02 * S, 1, 2.5), matWood);
        step.position.set(0, L.plinthH + sh * 0.5, stairZ0 + 0.13 * S + si * 0.25 * S);
        animGroup.add(step);
    }

    // Safety Guardrails around Boarding Deck (with vertical balusters bridging to deck)
    const railYTop = L.deckTopY + 0.56 * S;
    const railYMid = L.deckTopY + 0.30 * S;
    const postGeo = makeRoundedBox(0.075 * S, 0.62 * S, 0.075 * S, 0.015 * S, 1, 2.5);
    const frontRailZ = L.wheelZ + L.deckD * 0.5 - 0.12 * S;
    const backRailZ = L.wheelZ - L.deckD * 0.5 + 0.12 * S;
    for (const sx of [-1, 1]) {
        const xInner = sx * 0.88 * S;
        const xOuter = sx * (L.deckW * 0.5 - 0.14 * S);
        const xMid = (xInner + xOuter) * 0.5;
        for (const [pi, px] of [xInner, xMid, xOuter].entries()) {
            const fp = makeMesh(`ride_frail_post_${sx > 0 ? 'l' : 'r'}_${pi + 1}`, postGeo, matBrass);
            fp.position.set(px, L.deckTopY + 0.29 * S, frontRailZ);
            animGroup.add(fp);
        }
        animGroup.add(makeStrutBetween(`ride_frail_top_${sx > 0 ? 'l' : 'r'}`, [xInner, railYTop, frontRailZ], [xOuter, railYTop, frontRailZ], 0.028 * S, matBrass, { embed: 0.02 * S }));
        animGroup.add(makeStrutBetween(`ride_frail_mid_${sx > 0 ? 'l' : 'r'}`, [xInner, railYMid, frontRailZ], [xOuter, railYMid, frontRailZ], 0.022 * S, matDarkIron, { embed: 0.02 * S }));
    }
    const rearXs = [-2.28 * S, -1.14 * S, 0, 1.14 * S, 2.28 * S];
    for (const [ri, rx] of rearXs.entries()) {
        const bp = makeMesh(`ride_brail_post_${ri + 1}`, postGeo, matBrass);
        bp.position.set(rx, L.deckTopY + 0.29 * S, backRailZ);
        animGroup.add(bp);
    }
    animGroup.add(makeStrutBetween('ride_brail_top', [-2.28 * S, railYTop, backRailZ], [2.28 * S, railYTop, backRailZ], 0.028 * S, matBrass, { embed: 0.02 * S }));
    animGroup.add(makeStrutBetween('ride_brail_mid', [-2.28 * S, railYMid, backRailZ], [2.28 * S, railYMid, backRailZ], 0.022 * S, matDarkIron, { embed: 0.02 * S }));
    postGeo.dispose();

    // Twin A-Frame Support Towers & Central Axle Bearings
    const footPadGeo = makeRoundedBox(0.46 * S, 0.14 * S, 0.42 * S, 0.03 * S, 1, 2.5);
    const bearingGeo = makeLatheProfile([[0, -0.18 * S], [0.28 * S, -0.18 * S], [0.32 * S, -0.12 * S], [0.32 * S, 0.12 * S], [0.28 * S, 0.18 * S], [0, 0.18 * S]], 14);
    bearingGeo.rotateX(Math.PI * 0.5);
    for (const sz of [-1, 1]) {
        const tz = L.wheelZ + sz * L.towerHalfZ;
        const sideTag = sz > 0 ? 'f' : 'b';
        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const pad = makeMesh(`ride_tower_foot_${sideTag}_${xTag}`, footPadGeo, matDarkIron);
            pad.position.set(sx * L.towerFootX, L.deckTopY + 0.05 * S, tz);
            animGroup.add(pad);
            animGroup.add(makeStrutBetween(
                `ride_aframe_leg_${sideTag}_${xTag}`,
                [sx * L.towerFootX, L.deckTopY + 0.06 * S, tz],
                [0, L.axleY, tz],
                [0.13 * S, 0.10 * S],
                matTower,
                { embed: 0.04 * S, radialSeg: 10 }
            ));
        }
        const midRatio = 0.46;
        const midY = L.deckTopY + (L.axleY - L.deckTopY) * midRatio;
        const midX = L.towerFootX * (1 - midRatio);
        animGroup.add(makeStrutBetween(`ride_aframe_tie_${sideTag}`, [-midX, midY, tz], [midX, midY, tz], 0.075 * S, matBrass, { embed: 0.04 * S, radialSeg: 8 }));

        const bearing = markNamedPart(makeMesh(`ride_axle_bearing_${sideTag}`, bearingGeo, matDarkIron));
        bearing.position.set(0, L.axleY, tz);
        animGroup.add(bearing);

        const capFinial = makeMesh(`ride_bearing_cap_${sideTag}`, makeLatheProfile([[0, 0], [0.20 * S, 0], [0.16 * S, 0.10 * S], [0, 0.14 * S]], 12), matBrass);
        capFinial.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        capFinial.position.set(0, L.axleY, tz + sz * 0.17 * S);
        animGroup.add(capFinial);
    }
    footPadGeo.dispose();
    bearingGeo.dispose();

    // Central Static Axle Shaft
    const axleGeo = makeLatheProfile([[0, -1.24 * S], [L.rAxle, -1.24 * S], [L.rAxle, 1.24 * S], [0, 1.24 * S]], 12);
    axleGeo.rotateX(Math.PI * 0.5);
    const axleShaft = markNamedPart(makeMesh('ride_central_axle', axleGeo, matDarkIron));
    axleShaft.position.set(0, L.axleY, L.wheelZ);
    animGroup.add(axleShaft);
    axleGeo.dispose();

    // Rear-Side Drive Motor Housing & Belt Guard (Back-3/4 Detail)
    const motorHousing = markNamedPart(makeMesh('ride_drive_motor', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.68 * S, 0.64 * S, 0.05 * S, 2, 2.5)), matDarkIron));
    motorHousing.position.set(0, L.deckTopY + 0.32 * S, L.wheelZ - L.towerHalfZ - 0.14 * S);
    animGroup.add(motorHousing);
    const finGeo = makeRoundedBox(0.88 * S, 0.04 * S, 0.08 * S, 0.01 * S, 1, 2.5);
    for (let fi = 0; fi < 3; fi++) {
        const fin = makeMesh(`ride_motor_fin_${fi + 1}`, finGeo, matBrass);
        fin.position.set(0, L.deckTopY + 0.18 * S + fi * 0.14 * S, L.wheelZ - L.towerHalfZ - 0.47 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();
    animGroup.add(makeStrutBetween('ride_drive_conduit', [0, L.deckTopY + 0.60 * S, L.wheelZ - L.towerHalfZ - 0.04 * S], [0, L.axleY - 0.18 * S, L.wheelZ - L.towerHalfZ], 0.055 * S, matBrass, { embed: 0.04 * S, radialSeg: 8 }));

    // Rotating Wheel Assembly (rotor_pivot centered at [0, L.axleY, L.wheelZ], Z-axis spin)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.wheelZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 3.5, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubDrumGeo = makeLatheProfile([[0, -0.58 * S], [L.rHub, -0.58 * S], [L.rHub * 1.12, -0.44 * S], [L.rHub * 1.12, 0.44 * S], [L.rHub, 0.58 * S], [0, 0.58 * S]], 16);
    hubDrumGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('wheel_center_hub', hubDrumGeo, matWheel)));
    hubDrumGeo.dispose();

    const outerRimGeo = new THREE.TorusGeometry(L.rWheel, 0.068 * S, 8, 28);
    const innerRimGeo = new THREE.TorusGeometry(L.rInner, 0.046 * S, 8, 24);
    for (const sz of [-1, 1]) {
        const rTag = sz > 0 ? 'f' : 'b';
        const oRim = markNamedPart(makeMesh(`wheel_outer_rim_${rTag}`, outerRimGeo, matWheel));
        oRim.position.set(0, 0, sz * L.rimHalfZ);
        const iRim = makeMesh(`wheel_inner_rim_${rTag}`, innerRimGeo, matWheelBrass);
        iRim.position.set(0, 0, sz * L.rimHalfZ);
        rotorPivot.add(oRim, iRim);
    }
    outerRimGeo.dispose();
    innerRimGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.065 * S, 6, 6);
    const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.25 * S, 0.66 * S, 0.05 * S, 1, 2.4, 1.12));
    const podGlassGeo = makeRoundedBox(0.48 * S, 0.17 * S, 0.60 * S, 0.03 * S, 1, 2.4);
    const podRoofGeo = makeRoundedBox(0.60 * S, 0.08 * S, 0.72 * S, 0.03 * S, 1, 2.5, 0.88);

    for (let i = 0; i < L.gondolaCount; i++) {
        const ang = (i / L.gondolaCount) * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const gx = cosA * L.rWheel;
        const gy = sinA * L.rWheel;

        // Front & Rear Radial Spokes
        for (const sz of [-1, 1]) {
            const zS = sz * L.rimHalfZ;
            rotorPivot.add(makeStrutBetween(`wheel_spoke_${i + 1}_${sz > 0 ? 'f' : 'b'}`, [cosA * (L.rHub * 0.8), sinA * (L.rHub * 0.8), zS * 0.92], [gx, gy, zS], 0.032 * S, matWheel, { embed: 0.03 * S, radialSeg: 6 }));
        }
        // Gondola Crossbar
        rotorPivot.add(makeStrutBetween(`wheel_crossbar_${i + 1}`, [gx, gy, -L.rimHalfZ], [gx, gy, L.rimHalfZ], 0.034 * S, matWheelBrass, { embed: 0.04 * S, radialSeg: 6 }));

        // Rim Carnival Light Bulb (front face)
        const bulb = makeMesh(`wheel_rim_bulb_${i + 1}`, bulbGeo, matGlow, false);
        bulb.position.set(cosA * (L.rWheel + 0.05 * S), sinA * (L.rWheel + 0.05 * S), L.rimHalfZ + 0.075 * S);
        rotorPivot.add(bulb);

        // Suspended Passenger Gondola Pod
        const podMat = i % 2 === 0 ? matCabinA : matCabinB;
        const roofY = gy - 0.14 * S;
        const glassY = gy - 0.25 * S;
        const bodyY = gy - 0.42 * S;
        for (const sz of [-1, 1]) {
            rotorPivot.add(makeStrutBetween(`gondola_hanger_${i + 1}_${sz > 0 ? 'f' : 'b'}`, [gx, gy, sz * 0.25 * S], [gx, roofY, sz * 0.25 * S], 0.022 * S, matWheelBrass, { embed: 0.025 * S, radialSeg: 6 }));
        }
        const roof = makeMesh(`gondola_roof_${i + 1}`, podRoofGeo, matWheelBrass);
        roof.position.set(gx, roofY, 0);
        const glass = makeMesh(`gondola_window_${i + 1}`, podGlassGeo, matGlass, false);
        glass.position.set(gx, glassY, 0);
        const body = makeMesh(`gondola_cabin_${i + 1}`, podBodyGeo, podMat);
        body.position.set(gx, bodyY, 0);
        rotorPivot.add(roof, glass, body);
    }
    bulbGeo.dispose();
    podBodyGeo.dispose();
    podGlassGeo.dispose();
    podRoofGeo.dispose();

    // Front Welcome Arch & 512px Marquee Sign
    const archPostGeo = makeRoundedBox(0.16 * S, L.archH, 0.16 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const ap = makeMesh(`ride_arch_post_${sx > 0 ? 'l' : 'r'}`, archPostGeo, matTower);
        ap.position.set(sx * 0.98 * S, L.plinthH + L.archH * 0.5 - 0.02 * S, L.archZ);
        animGroup.add(ap);
    }
    archPostGeo.dispose();

    const marqueeBoard = markNamedPart(makeMesh('ride_marquee_board', bakeConvexEdgeHighlight(makeRoundedBox(2.36 * S, 0.56 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matBrass));
    marqueeBoard.position.set(0, L.plinthH + L.archH + 0.08 * S, L.archZ);
    animGroup.add(marqueeBoard);

    const matMarquee = makeCanvasDecal('mat_ride_marquee', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2430';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STAR WHEEL', w * 0.5, h * 0.52, w - 80);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('ride_marquee_decal', marqueeBoard, matMarquee, [2.12 * S, 0.42 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Asymmetric Right-Side Vintage Lamp Post (clamped inside plinth)
    const lampX = 3.25 * S;
    const lampZ = 1.35 * S;
    const lampBase = makeMesh('ride_lamp_base', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.16 * S, 0.24 * S], [0.06 * S, 0.34 * S], [0.05 * S, 1.85 * S], [0, 1.85 * S]], 10), matDarkIron);
    lampBase.position.set(lampX, L.plinthH - 0.02 * S, lampZ);
    const lampGlobe = makeMesh('ride_lamp_globe', new THREE.SphereGeometry(0.18 * S, 10, 8), matGlow, false);
    lampGlobe.position.set(lampX, L.plinthH + 1.96 * S, lampZ);
    animGroup.add(lampBase, lampGlobe);

    // Optional Hero Asymmetric Ticket Booth (structure knob)
    let boothBody = null;
    if (L.hasTicketBooth) {
        boothBody = markNamedPart(makeMesh('ride_ticket_booth', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW, L.boothH, L.boothD, 0.05 * S, 2, 2.5, 0.94)), matTower));
        boothBody.position.set(L.boothX, L.plinthH + L.boothH * 0.5 - 0.02 * S, L.boothZ);
        animGroup.add(boothBody);

        const boothWindow = makeMesh('ride_booth_window', makeRecessedPanel(0.76 * S, 0.64 * S, 0.14 * S, 0.08 * S, 0.08 * S, 0.02 * S), matBrass);
        boothWindow.position.set(L.boothX, L.plinthH + 1.06 * S, L.boothZ + L.boothD * 0.5 + 0.01 * S);
        animGroup.add(boothWindow);

        const boothGlass = makeMesh('ride_booth_glass', makeRoundedBox(0.58 * S, 0.46 * S, 0.04 * S, 0.01 * S, 1, 2.4), matGlow, false);
        boothGlass.position.set(L.boothX, L.plinthH + 1.06 * S, L.boothZ + L.boothD * 0.5 + 0.02 * S);
        animGroup.add(boothGlass);

        const counter = makeMesh('ride_booth_counter', makeRoundedBox(0.92 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5), matWood);
        counter.position.set(L.boothX, L.plinthH + 0.72 * S, L.boothZ + L.boothD * 0.5 + 0.09 * S);
        animGroup.add(counter);

        const boothRoof = markNamedPart(makeMesh('ride_booth_roof', makeFlaredRoof(L.boothW + 0.34 * S, 0.58 * S, L.boothD + 0.34 * S, 0.08 * S, 0.10 * S, { ridgeAxis: 'x' }), matAwning));
        boothRoof.position.set(L.boothX, L.plinthH + L.boothH - 0.04 * S, L.boothZ);
        animGroup.add(boothRoof);
    }

    // Mandatory Structure Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('roof_mount', animGroup, [0, L.marqueeTopY, L.archZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinth, { name: 'col_ride_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rotorPivot, { name: 'col_ride_wheel', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
    if (boothBody) {
        addAutoCollider(boothBody, { name: 'col_ticket_booth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}