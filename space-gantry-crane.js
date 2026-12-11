// Asset: space_gantry_crane | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Orbital docking-bay double-girder gantry crane with sliding winch trolley, rotary mag-grapple & optional operator pod.

export const meta = {
    id: 'space_gantry_crane',
    name: 'Space Gantry Crane',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'cargo_hoist'],
    sceneTags: ['gantry', 'crane', 'space', 'orbital', 'hangar', 'machinery', 'industrial', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'hazard_amber', 'deep_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spanWidth: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.4, step: 0.2 },
        trolleySlide: { type: 'number', group: 'structure', default: 0.0, min: -0.7, max: 0.7, step: 0.1 },
        hasOperatorPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Bay', values: { colorway: 'orbital_white', accentColor: '', spanWidth: 3.4, trolleySlide: 0.0, hasOperatorPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cargo Span', values: { colorway: 'deep_titanium', accentColor: '', spanWidth: 2.6, trolleySlide: -0.3, hasOperatorPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Wide-Bay Crane', values: { colorway: 'hazard_amber', accentColor: '', spanWidth: 4.4, trolleySlide: 0.4, hasOperatorPod: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Orbital Shift', values: { colorway: 'orbital_white', accentColor: '#00E5FF', spanWidth: 3.4, trolleySlide: 0.3, hasOperatorPod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autonomous Amber Rig', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', spanWidth: 3.8, trolleySlide: -0.5, hasOperatorPod: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_cargo_container', 'spaceport_fuel_manifold', 'lunar_rover_loader', 'hangar_airlock_bulkhead'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'hazard_amber', 'deep_titanium'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spanWidth = clamp(options.spanWidth, 2.6, 4.4, 3.4);
    const trolleySlide = clamp(options.trolleySlide, -0.7, 0.7, 0.0);
    const hasOperatorPod = options.hasOperatorPod !== undefined ? Boolean(options.hasOperatorPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spanWidth, trolleySlide, hasOperatorPod, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { primary: '#E4E9F0', frame: '#3A414A', metal: '#B8C4D0', drum: '#D4A24C', rubber: '#23272F', glow: '#00E5FF' },
        hazard_amber: { primary: '#DF9B2C', frame: '#323842', metal: '#BAC4CE', drum: '#9BA6B2', rubber: '#20242B', glow: '#FF9E2C' },
        deep_titanium: { primary: '#566270', frame: '#2C323B', metal: '#C6D0DA', drum: '#D4A24C', rubber: '#1D2128', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanS = spanWidth * S;
    const halfSpan = spanS * 0.5;
    const bogieL = 1.62 * S;
    const bogieW = 0.44 * S;
    const bogieH = 0.28 * S;
    const bridgeY = 2.68 * S;
    const girderH = 0.34 * S;
    const girderD = 0.18 * S;
    const girderZ = 0.32 * S;
    const bridgeTotalW = spanS + 0.78 * S;
    const trolleyY = bridgeY + girderH * 0.5 + 0.14 * S;
    const slideLimit = Math.max(0.35 * S, halfSpan - 0.62 * S);

    const L = strictLayout({
        S, spanS, halfSpan, bogieL, bogieW, bogieH, bridgeY, girderH, girderD, girderZ, bridgeTotalW,
        trolleyY, slideLimit,
        trolleyW: 0.76 * S, trolleyH: 0.24 * S, trolleyD: 0.86 * S,
        cableDrop: 1.02 * S,
        rWheel: 0.11 * S, rDrum: 0.14 * S, rGear: 0.19 * S, rBeacon: 0.055 * S, rDial: 0.095 * S, rDish: 0.17 * S
    });

    const matPrimary = makeMat('mat_crane_primary', 'primary_surface', {
        color: pal.primary, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.42, metalness: 0.16, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_crane_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.38, hdrMetalness: 0.68, microKind: 'metal'
    });
    const matMetal = makeMat('mat_crane_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDrum = makeMat('mat_crane_drum', 'metal_hardware', {
        color: pal.drum, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRadar = makeMat('mat_crane_radar', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_crane_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_crane_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_primary) matByName.mat_crane_primary.color.set(p.primary);
        if (matByName.mat_crane_frame) matByName.mat_crane_frame.color.set(p.frame);
        if (matByName.mat_crane_metal) matByName.mat_crane_metal.color.set(p.metal);
        if (matByName.mat_crane_drum) matByName.mat_crane_drum.color.set(p.drum);
        if (matByName.mat_crane_radar) matByName.mat_crane_radar.color.set(p.metal);
        if (matByName.mat_crane_rubber) matByName.mat_crane_rubber.color.set(p.rubber);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(g);
            setDayEmissive(matByName.mat_crane_beacon, g, 0.30);
            setNightEmissive(matByName.mat_crane_beacon, g, 1.55);
        }
    });

    const matHazardDecal = makeCanvasDecal('mat_crane_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A935';
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 6, h * 0.28);
            ctx2d.lineTo(i * 44 - 28, h * 0.28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EAF0F6';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORBITAL GANTRY 04 · 40T', w * 0.5, h * 0.68, w * 0.90);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.1 });

    const matGaugeDecal = makeCanvasDecal('mat_crane_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E5A935';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, -Math.PI * 0.85, -Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });

    const bogieBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bogieW, L.bogieH, L.bogieL, 0.035 * S, 2, 2.5));
    const bumperGeo = makeRoundedBox(L.bogieW * 0.88, L.bogieH * 0.62, 0.10 * S, 0.022 * S, 2, 2.4);
    const rollerGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rWheel, -0.14 * S], [L.rWheel, -0.09 * S],
        [L.rWheel * 0.84, -0.08 * S], [L.rWheel * 0.84, 0.08 * S],
        [L.rWheel, 0.09 * S], [L.rWheel, 0.14 * S], [0, 0.14 * S]
    ], 14);
    rollerGeo.rotateZ(-Math.PI * 0.5);
    const clampPadGeo = makeRoundedBox(0.14 * S, 0.08 * S, 0.24 * S, 0.015 * S, 1, 2.5);
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.32 * S, 1.02 * S, 0.032 * S, 2, 2.5));
    const flangeGeo = makeLatheProfile([
        [0.07 * S, 0], [0.135 * S, 0], [0.135 * S, 0.035 * S],
        [0.105 * S, 0.035 * S], [0.105 * S, 0.15 * S], [0.07 * S, 0.15 * S]
    ], 12);

    const legColNodes = { l: [], r: [] };
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const xLeg = sgn * L.halfSpan;

        const bogie = markNamedPart(makeMesh(`crane_bogie_${tag}`, bogieBodyGeo, matFrame));
        bogie.position.set(xLeg, L.rWheel + L.bogieH * 0.48, 0);
        animGroup.add(bogie);
        legColNodes[tag].push(bogie);

        for (const sz of [-1, 1]) {
            const bumper = makeMesh(`crane_bumper_${tag}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
            bumper.position.set(xLeg, L.rWheel + L.bogieH * 0.44, sz * (L.bogieL * 0.5 + 0.03 * S));
            animGroup.add(bumper);

            const roller = makeMesh(`crane_roller_${tag}_${sz > 0 ? 'f' : 'b'}`, rollerGeo, matDrum);
            roller.position.set(xLeg, L.rWheel, sz * (L.bogieL * 0.34));
            animGroup.add(roller);

            const clampPad = makeMesh(`crane_rail_clamp_${tag}_${sz > 0 ? 'f' : 'b'}`, clampPadGeo, matPrimary);
            clampPad.position.set(xLeg + sgn * (L.bogieW * 0.48), L.rWheel + 0.05 * S, sz * (L.bogieL * 0.24));
            animGroup.add(clampPad);
        }

        const port = makeMesh(`crane_dock_port_${tag}`, flangeGeo, matMetal);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(xLeg + sgn * (L.bogieW * 0.46), L.rWheel + L.bogieH * 0.55, 0);
        animGroup.add(port);

        const saddle = markNamedPart(makeMesh(`crane_leg_saddle_${tag}`, saddleGeo, matPrimary));
        saddle.position.set(xLeg, L.bridgeY - L.girderH * 0.22, 0);
        animGroup.add(saddle);
        legColNodes[tag].push(saddle);

        const footY = L.rWheel + L.bogieH * 0.82;
        const topY = L.bridgeY - L.girderH * 0.30;
        const pBotF = [xLeg, footY, L.bogieL * 0.34];
        const pTopF = [xLeg, topY, L.girderZ];
        const pBotB = [xLeg, footY, -L.bogieL * 0.34];
        const pTopB = [xLeg, topY, -L.girderZ];

        const legF = markNamedPart(makeStrutBetween(`crane_leg_front_${tag}`, pBotF, pTopF, [0.115 * S, 0.095 * S], matPrimary, { embed: 0.04 * S, radialSeg: 10, parent: animGroup }));
        const legB = markNamedPart(makeStrutBetween(`crane_leg_rear_${tag}`, pBotB, pTopB, [0.115 * S, 0.095 * S], matPrimary, { embed: 0.04 * S, radialSeg: 10, parent: animGroup }));
        legColNodes[tag].push(legF, legB);

        const midY = (footY + topY) * 0.5;
        const midZ = (L.bogieL * 0.34 + L.girderZ) * 0.5;
        makeStrutBetween(`crane_leg_cross_${tag}`, [xLeg, midY, midZ], [xLeg, midY, -midZ], 0.055 * S, matFrame, { embed: 0.03 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`crane_leg_diag_u_${tag}`, [xLeg, midY, -midZ], [xLeg, topY - 0.10 * S, L.girderZ], 0.042 * S, matFrame, { embed: 0.03 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`crane_leg_diag_d_${tag}`, [xLeg, footY + 0.14 * S, L.bogieL * 0.32], [xLeg, midY, -midZ], 0.042 * S, matFrame, { embed: 0.03 * S, radialSeg: 8, parent: animGroup });
    }
    bogieBodyGeo.dispose();
    bumperGeo.dispose();
    rollerGeo.dispose();
    clampPadGeo.dispose();
    saddleGeo.dispose();
    flangeGeo.dispose();

    const bridgeNodes = [];
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeTotalW, L.girderH, L.girderD, 0.028 * S, 2, 2.5));
    const endCapGeo = makeRoundedBox(0.12 * S, L.girderH * 0.92, L.girderZ * 2 + L.girderD * 0.88, 0.022 * S, 2, 2.5);
    const railBarGeo = makeRoundedBox(L.bridgeTotalW - 0.14 * S, 0.05 * S, 0.06 * S, 0.010 * S, 1, 2.5);

    for (const sz of [-1, 1]) {
        const gTag = sz > 0 ? 'front' : 'rear';
        const girder = markNamedPart(makeMesh(`crane_girder_${gTag}`, girderGeo, matPrimary));
        girder.position.set(0, L.bridgeY, sz * L.girderZ);
        animGroup.add(girder);
        bridgeNodes.push(girder);

        const rail = makeMesh(`crane_trolley_rail_${gTag}`, railBarGeo, matMetal);
        rail.position.set(0, L.bridgeY + L.girderH * 0.5 + 0.02 * S, sz * L.girderZ);
        animGroup.add(rail);

        mountSurfaceDecal(`crane_hazard_stripe_${gTag}`, girder, matHazardDecal, [Math.min(1.65 * S, L.spanS * 0.56), L.girderH * 0.72], {
            face: sz > 0 ? '+z' : '-z', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }
    girderGeo.dispose();
    railBarGeo.dispose();

    for (const sx of [-1, 1]) {
        const cap = makeMesh(`crane_bridge_endcap_${sx < 0 ? 'l' : 'r'}`, endCapGeo, matFrame);
        cap.position.set(sx * (L.bridgeTotalW * 0.5 - 0.02 * S), L.bridgeY, 0);
        animGroup.add(cap);
        bridgeNodes.push(cap);
    }
    endCapGeo.dispose();

    const tieGeo = makeRoundedBox(0.10 * S, 0.06 * S, L.girderZ * 2 - L.girderD * 0.6, 0.012 * S, 1, 2.5);
    const tieCount = 5;
    for (let i = 0; i < tieCount; i++) {
        const u = tieCount > 1 ? i / (tieCount - 1) : 0.5;
        const tx = -L.halfSpan * 0.82 + u * L.spanS * 0.82;
        const tie = makeMesh(`crane_bridge_tie_${i + 1}`, tieGeo, matFrame);
        tie.position.set(tx, L.bridgeY - L.girderH * 0.34, 0);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    const catwalkGeo = makeRoundedBox(L.spanS * 0.86, 0.045 * S, 0.24 * S, 0.010 * S, 1, 2.5);
    const catwalk = markNamedPart(makeMesh('crane_rear_catwalk', catwalkGeo, matFrame));
    catwalk.position.set(0, L.bridgeY + L.girderH * 0.36, -(L.girderZ + L.girderD * 0.5 + 0.11 * S));
    animGroup.add(catwalk);
    catwalkGeo.dispose();

    const postGeo = makeRoundedBox(0.036 * S, 0.34 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const px = -L.spanS * 0.38 + (i / 3) * L.spanS * 0.76;
        const post = makeMesh(`crane_rail_post_${i + 1}`, postGeo, matMetal);
        post.position.set(px, L.bridgeY + L.girderH * 0.36 + 0.18 * S, -(L.girderZ + L.girderD * 0.5 + 0.20 * S));
        animGroup.add(post);
    }
    postGeo.dispose();
    const handrail = makeMesh('crane_rear_handrail', makeRoundedBox(L.spanS * 0.78, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.5), matMetal);
    handrail.position.set(0, L.bridgeY + L.girderH * 0.36 + 0.34 * S, -(L.girderZ + L.girderD * 0.5 + 0.20 * S));
    animGroup.add(handrail);

    const cablePts = [];
    for (let i = 0; i <= 12; i++) {
        const u = i / 12;
        const cx = -L.halfSpan * 0.88 + u * (L.halfSpan * 1.15);
        const sag = Math.abs(Math.sin(u * Math.PI * 3)) * 0.12 * S;
        cablePts.push([cx, L.bridgeY - L.girderH * 0.42 - sag, -(L.girderZ + L.girderD * 0.5 + 0.04 * S)]);
    }
    const festoonCable = makeMesh('crane_festoon_cable', makeTaperedTube(cablePts, 0.022 * S, 24, 8), matRubber);
    animGroup.add(festoonCable);

    const pwrCabX = -L.halfSpan - L.bogieW * 0.48 - 0.18 * S;
    const pwrCabY = L.rWheel + L.bogieH + 0.56 * S;
    const pwrCabinet = markNamedPart(makeMesh('crane_power_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.72 * S, 0.56 * S, 0.032 * S, 2, 2.5)), matFrame));
    pwrCabinet.position.set(pwrCabX, pwrCabY, 0);
    animGroup.add(pwrCabinet);
    legColNodes.l.push(pwrCabinet);

    const dialGeo = makeLatheProfile([[0, 0], [L.rDial * 1.12, 0], [L.rDial * 1.12, 0.04 * S], [L.rDial, 0.055 * S], [0, 0.055 * S]], 14);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialMesh = makeMesh('crane_load_dial', dialGeo, matMetal);
    dialMesh.position.set(pwrCabX, pwrCabY + 0.14 * S, 0.275 * S);
    animGroup.add(dialMesh);
    dialGeo.dispose();
    mountSurfaceDecal('crane_load_gauge', dialMesh, matGaugeDecal, [L.rDial * 1.72, L.rDial * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const finGeo = makeRoundedBox(0.28 * S, 0.03 * S, 0.06 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`crane_cabinet_fin_${f + 1}`, finGeo, matMetal);
        fin.position.set(pwrCabX, pwrCabY - 0.20 * S + f * 0.12 * S, -0.295 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const coolantTube = makeMesh('crane_coolant_core', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.42 * S], [0, 0.42 * S]], 10), matGlow, false);
    coolantTube.position.set(pwrCabX - 0.19 * S, pwrCabY - 0.20 * S, 0.08 * S);
    animGroup.add(coolantTube);

    if (hasOperatorPod) {
        const podX = L.halfSpan + 0.48 * S;
        const podY = L.bridgeY - 0.58 * S;
        const podW = 0.72 * S;
        const podH = 0.68 * S;
        const podD = 0.84 * S;

        const podShell = markNamedPart(makeMesh('crane_operator_pod', bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.055 * S, 2, 2.45)), matPrimary));
        podShell.position.set(podX, podY, 0.06 * S);
        animGroup.add(podShell);
        legColNodes.r.push(podShell);

        makeStrutBetween('crane_pod_bracket_u', [L.halfSpan, L.bridgeY - 0.26 * S, 0.22 * S], [podX - podW * 0.38, podY + podH * 0.30, 0.22 * S], 0.055 * S, matFrame, { embed: 0.04 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween('crane_pod_bracket_d', [L.halfSpan, podY - podH * 0.34, -0.18 * S], [podX - podW * 0.38, podY - podH * 0.30, -0.18 * S], 0.055 * S, matFrame, { embed: 0.04 * S, radialSeg: 8, parent: animGroup });

        const podFrame = makeMesh('crane_pod_viewport_frame', makeRecessedPanel(podW * 0.80, podH * 0.52, 0.07 * S, 0.045 * S, 0.042 * S, 0.010 * S, { face: '+z' }), matFrame);
        podFrame.position.set(podX, podY + 0.05 * S, 0.06 * S + podD * 0.5 + 0.012 * S);
        animGroup.add(podFrame);

        const podGlass = makeMesh('crane_pod_visor', makeRoundedBox(podW * 0.70, podH * 0.42, 0.025 * S, 0.008 * S, 1, 2.4), matGlass, false);
        podGlass.position.set(podX, podY + 0.05 * S, 0.06 * S + podD * 0.5 + 0.024 * S);
        animGroup.add(podGlass);

        const matConsole = makeCanvasDecal('mat_crane_pod_console', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D141F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 4;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('MAG-LOCK READY', w * 0.5, h * 0.56, w * 0.82);
        }, { width: 256, height: 128, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
        const consoleBox = makeMesh('crane_pod_console', makeRoundedBox(podW * 0.54, podH * 0.24, 0.03 * S, 0.008 * S, 1, 2.5), matFrame);
        consoleBox.position.set(podX, podY + 0.02 * S, 0.06 * S + podD * 0.5 - 0.005 * S);
        animGroup.add(consoleBox);
        mountSurfaceDecal('crane_pod_screen', consoleBox, matConsole, [podW * 0.46, podH * 0.18], { face: '+z', surfaceOffset: 0.004 * S, parent: animGroup });

        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [podX + 0.08 * S, podY + podH * 0.5 + 0.06 * S, -0.08 * S], {
            role: 'radar_scanner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const radarMast = makeMesh('crane_radar_mast', makeLatheProfile([[0, -0.06 * S], [0.045 * S, -0.06 * S], [0.035 * S, 0.12 * S], [0, 0.12 * S]], 10), matFrame);
        const dishGeo = makeLatheProfile([
            [0, 0.08 * S], [L.rDish * 0.45, 0.10 * S], [L.rDish, 0.17 * S],
            [L.rDish * 0.94, 0.19 * S], [L.rDish * 0.42, 0.125 * S], [0, 0.11 * S]
        ], 14);
        dishGeo.rotateX(0.45);
        const dishMesh = makeMesh('crane_radar_dish', dishGeo, matRadar);
        const dishTip = makeMesh('crane_radar_emitter', new THREE.SphereGeometry(0.032 * S, 8, 6), matGlow, false);
        dishTip.position.set(0, 0.16 * S, 0.07 * S);
        radarPivot.add(radarMast, dishMesh, dishTip);
        dishGeo.dispose();
    }

    const trolleyPivot = markNamedPart(mountPivotAtLocal('trolley_slide_pivot', animGroup, [0, L.trolleyY, 0], {
        role: 'trolley_carriage', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
        limitsMeters: { x: [-L.slideLimit, L.slideLimit] }, defaultOpenRatio: 0
    }));
    const trolleyOffset = makeOffsetGroup(trolleyPivot, 'trolley_offset', [0, 0, 0], [trolleySlide * L.slideLimit, 0, 0]);

    const trolleyDeck = markNamedPart(makeMesh('crane_trolley_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.trolleyW, L.trolleyH, L.trolleyD, 0.030 * S, 2, 2.5)), matFrame));
    trolleyOffset.add(trolleyDeck);

    const motorHood = makeMesh('crane_winch_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.trolleyW * 0.56, 0.24 * S, L.trolleyD * 0.42, 0.028 * S, 2, 2.5)), matPrimary);
    motorHood.position.set(-0.14 * S, L.trolleyH * 0.5 + 0.10 * S, -0.18 * S);
    trolleyOffset.add(motorHood);

    const beaconBase = makeMesh('crane_beacon_base', makeLatheProfile([[0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.1, 0.04 * S], [0, 0.04 * S]], 10), matFrame);
    beaconBase.position.set(0.24 * S, L.trolleyH * 0.5 + 0.01 * S, 0.26 * S);
    const beaconDome = makeMesh('crane_warning_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false);
    beaconDome.position.set(0.24 * S, L.trolleyH * 0.5 + 0.065 * S, 0.26 * S);
    trolleyOffset.add(beaconBase, beaconDome);

    const tWheelGeo = makeLatheProfile([[0, -0.045 * S], [0.075 * S, -0.045 * S], [0.075 * S, 0.045 * S], [0, 0.045 * S]], 12);
    tWheelGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tw = makeMesh(`crane_trolley_wheel_${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tWheelGeo, matMetal);
            tw.position.set(sx * (L.trolleyW * 0.38), -L.trolleyH * 0.38, sz * L.girderZ);
            trolleyOffset.add(tw);
        }
    }
    tWheelGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', trolleyOffset, [0.06 * S, L.trolleyH * 0.5 + 0.13 * S, 0.08 * S], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rDrum * 1.18, -0.22 * S], [L.rDrum * 1.18, -0.18 * S],
        [L.rDrum, -0.17 * S], [L.rDrum, 0.17 * S],
        [L.rDrum * 1.18, 0.18 * S], [L.rDrum * 1.18, 0.22 * S], [0, 0.22 * S]
    ], 14);
    drumGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('crane_winch_drum', drumGeo, matDrum)));
    drumGeo.dispose();

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.46), 0.055 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
        const cog = makeMesh(`crane_winch_cog_${sx < 0 ? 'l' : 'r'}`, cogGeo, matDrum);
        cog.position.set(sx * 0.24 * S, 0, 0);
        gearPivot.add(cog);
    }
    cogGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(`crane_hoist_cable_${sx < 0 ? 'l' : 'r'}`, [sx * 0.12 * S, -L.trolleyH * 0.30, 0], [sx * 0.12 * S, -L.cableDrop + 0.10 * S, 0], 0.022 * S, matMetal, { embed: 0.04 * S, radialSeg: 8, parent: trolleyOffset });
    }

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', trolleyOffset, [0, -L.cableDrop, 0], {
        role: 'grapple_swivel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const swivelCollar = makeMesh('crane_swivel_collar', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.18 * S, 0.12 * S], [0.12 * S, 0.18 * S], [0, 0.18 * S]], 12), matMetal);
    swivelCollar.position.set(0, -0.02 * S, 0);
    const grappleHead = markNamedPart(makeMesh('crane_grapple_head', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.18 * S, 0.62 * S, 0.032 * S, 2, 2.5)), matPrimary));
    grappleHead.position.set(0, -0.10 * S, 0);
    const magCore = makeMesh('crane_mag_emitter', makeLatheProfile([[0, -0.05 * S], [0.15 * S, -0.05 * S], [0.18 * S, 0.02 * S], [0, 0.02 * S]], 12), matGlow, false);
    magCore.position.set(0, -0.18 * S, 0);
    turretYaw.add(swivelCollar, grappleHead, magCore);

    const prongPts = [
        [0, 0], [0.10 * S, 0], [0.15 * S, -0.18 * S],
        [0.08 * S, -0.34 * S], [0.02 * S, -0.32 * S], [0.06 * S, -0.17 * S], [0, -0.06 * S]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.08 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const prong = makeMesh(`crane_grapple_prong_${i + 1}`, prongGeo, matFrame);
        prong.position.set(Math.cos(ang) * 0.22 * S, -0.12 * S, Math.sin(ang) * 0.22 * S);
        prong.rotation.y = -ang;
        turretYaw.add(prong);
    }
    prongGeo.dispose();

    addSocket('port_a', animGroup, [-(L.halfSpan + L.bogieW * 0.46 + 0.15 * S), L.rWheel + L.bogieH * 0.55, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.halfSpan + L.bogieW * 0.46 + 0.15 * S, L.rWheel + L.bogieH * 0.55, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', turretYaw, [0, -0.40 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(legColNodes.l, { name: 'col_gantry_leg_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(legColNodes.r, { name: 'col_gantry_leg_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(bridgeNodes, { name: 'col_gantry_bridge', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_gantry_grapple', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}