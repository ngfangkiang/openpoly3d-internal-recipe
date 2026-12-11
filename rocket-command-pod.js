// Asset: rocket_command_pod | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rocket_command_pod',
    name: 'Rocket Command Pod',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'docking_port', 'crew_hatch'],
    sceneTags: ['rocket', 'command_pod', 'capsule', 'spacecraft', 'space', 'orbital', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_white', options: ['apollo_white', 'orbital_graphite', 'mars_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasDockingArray: { type: 'boolean', group: 'structure', default: true },
        hasLandingStruts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apollo Orbital Hero',
            values: { colorway: 'apollo_white', accentColor: '', podHeightRatio: 1.0, hasDockingArray: true, hasLandingStruts: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Re-Entry Core',
            values: { colorway: 'orbital_graphite', accentColor: '', podHeightRatio: 0.85, hasDockingArray: false, hasLandingStruts: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Mars Heavy Lander',
            values: { colorway: 'mars_ochre', accentColor: '', podHeightRatio: 1.15, hasDockingArray: true, hasLandingStruts: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Orbital Capsule',
            values: { colorway: 'apollo_white', accentColor: '#00E5FF', podHeightRatio: 1.05, hasDockingArray: true, hasLandingStruts: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Touchdown Surface Pod',
            values: { colorway: 'orbital_graphite', accentColor: '#FF9E2C', podHeightRatio: 0.95, hasDockingArray: false, hasLandingStruts: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_solar_array', 'lunar_rover_buggy', 'space_station_airlock', 'launch_gantry_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_white', 'orbital_graphite', 'mars_ochre'], 'apollo_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podHeightRatio = clamp(options.podHeightRatio, 0.85, 1.2, 1.0);
    const hasDockingArray = options.hasDockingArray !== undefined ? Boolean(options.hasDockingArray) : true;
    const hasLandingStruts = options.hasLandingStruts !== undefined ? Boolean(options.hasLandingStruts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, podHeightRatio, hasDockingArray, hasLandingStruts, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        apollo_white: {
            hull: '#EEF2F6',
            trim: '#363D47',
            shield: '#252830',
            hardware: '#D4A24C',
            dockMetal: '#B8C4D0',
            stripe: '#C93B4B',
            glow: '#00E5FF',
            cabin: '#FF9E2C'
        },
        orbital_graphite: {
            hull: '#4B5360',
            trim: '#262C35',
            shield: '#1C1F26',
            hardware: '#C8D2DC',
            dockMetal: '#D4A24C',
            stripe: '#2F6FD6',
            glow: '#FF9E2C',
            cabin: '#00E5FF'
        },
        mars_ochre: {
            hull: '#D98648',
            trim: '#3A3634',
            shield: '#262322',
            hardware: '#E2C285',
            dockMetal: '#B8C4D0',
            stripe: '#EEF2F6',
            glow: '#00E5FF',
            cabin: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseLiftY = hasLandingStruts ? 0.34 * S : 0.0;
    const shieldH = 0.34 * S;
    const hullH = 1.84 * S * podHeightRatio;
    const shroudH = 0.28 * S;
    const rBase = 1.46 * S;
    const rShoulder = 0.78 * S;
    const rTop = 0.64 * S;
    const rDock = 0.50 * S;
    const hullBotY = baseLiftY + shieldH;
    const hullTopY = hullBotY + hullH;
    const topDeckY = hullTopY + shroudH;
    const coneSlopeRad = Math.atan2(rBase - rShoulder, hullH);

    const L = strictLayout({
        S,
        podHeightRatio,
        baseLiftY,
        shieldH,
        hullH,
        shroudH,
        rBase,
        rShoulder,
        rTop,
        rDock,
        hullBotY,
        hullTopY,
        topDeckY,
        coneSlopeRad,
        rWindow: 0.19 * S,
        rThruster: 0.068 * S,
        rDish: 0.32 * S,
        rFootpad: 0.24 * S,
        footpadH: 0.065 * S
    });

    const evalHullRadiusAtY = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.hullBotY) / L.hullH));
        const ease = u * u * (3 - 2 * u);
        return L.rBase * (1 - u * 0.92 - ease * 0.08) + L.rShoulder * (u * 0.92 + ease * 0.08);
    };

    const matHull = makeMat('mat_pod_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matShield = makeMat('mat_pod_shield', 'stone_mineral', {
        color: pal.shield, roughness: 0.88, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matHardware = makeMat('mat_pod_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDockMetal = makeMat('mat_pod_dock_metal', 'metal_hardware', {
        color: pal.dockMetal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matStripe = makeMat('mat_pod_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.46, metalness: 0.04
    });
    const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
        color: '#6BB8E8', roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_pod_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCabinGlow = makeMat('mat_pod_cabin_glow', 'emissive_core', {
        color: pal.cabin, roughness: 0.16, metalness: 0.04,
        emissive: pal.cabin, emissiveIntensity: nightMode ? 1.20 : 0.12,
        dayEmissive: pal.cabin, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.cabin, nightEmissiveIntensity: 1.20
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
        if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
        if (matByName.mat_pod_shield) matByName.mat_pod_shield.color.set(p.shield);
        if (matByName.mat_pod_hardware) matByName.mat_pod_hardware.color.set(p.hardware);
        if (matByName.mat_pod_dock_metal) matByName.mat_pod_dock_metal.color.set(p.dockMetal);
        if (matByName.mat_pod_stripe) matByName.mat_pod_stripe.color.set(p.stripe);
        if (matByName.mat_pod_beacon) {
            matByName.mat_pod_beacon.color.set(g);
            setDayEmissive(matByName.mat_pod_beacon, g, 0.30);
            setNightEmissive(matByName.mat_pod_beacon, g, 1.55);
        }
        if (matByName.mat_pod_cabin_glow) {
            matByName.mat_pod_cabin_glow.color.set(p.cabin);
            setDayEmissive(matByName.mat_pod_cabin_glow, p.cabin, 0.12);
            setNightEmissive(matByName.mat_pod_cabin_glow, p.cabin, 1.20);
        }
    });

    // 1. Ablative Heat Shield & Service Skirt
    const shieldProfile = [
        [0, L.baseLiftY],
        [L.rBase * 0.45, L.baseLiftY + 0.02 * S],
        [L.rBase * 0.82, L.baseLiftY + 0.08 * S],
        [L.rBase * 1.02, L.baseLiftY + 0.18 * S],
        [L.rBase * 1.04, L.baseLiftY + 0.28 * S],
        [L.rBase * 0.99, L.hullBotY + 0.02 * S],
        [0, L.hullBotY + 0.02 * S]
    ];
    const heatShield = markNamedPart(makeMesh('pod_heat_shield', makeLatheProfile(shieldProfile, 28), matShield));
    animGroup.add(heatShield);

    const skirtProfile = [
        [0, L.hullBotY - 0.02 * S],
        [L.rBase * 1.015, L.hullBotY - 0.02 * S],
        [L.rBase * 1.025, L.hullBotY + 0.06 * S],
        [L.rBase * 0.99, L.hullBotY + 0.14 * S],
        [0, L.hullBotY + 0.14 * S]
    ];
    const serviceSkirt = markNamedPart(makeMesh('pod_service_skirt', bakeConvexEdgeHighlight(makeLatheProfile(skirtProfile, 28)), matTrim));
    animGroup.add(serviceSkirt);

    // 2. Main Conical Command Hull & Upper Parachute Shroud
    const hullProfile = [
        [0, L.hullBotY + 0.08 * S],
        [L.rBase * 0.985, L.hullBotY + 0.08 * S],
        [evalHullRadiusAtY(L.hullBotY + L.hullH * 0.25), L.hullBotY + L.hullH * 0.25],
        [evalHullRadiusAtY(L.hullBotY + L.hullH * 0.55), L.hullBotY + L.hullH * 0.55],
        [evalHullRadiusAtY(L.hullBotY + L.hullH * 0.85), L.hullBotY + L.hullH * 0.85],
        [L.rShoulder, L.hullTopY - 0.04 * S],
        [L.rShoulder * 0.94, L.hullTopY + 0.02 * S],
        [0, L.hullTopY + 0.02 * S]
    ];
    const mainHull = markNamedPart(makeMesh('pod_main_hull', makeLatheProfile(hullProfile, 32), matHull));
    animGroup.add(mainHull);

    // Accent livery band around lower-mid hull
    const bandY0 = L.hullBotY + L.hullH * 0.14;
    const bandY1 = L.hullBotY + L.hullH * 0.24;
    const bandProfile = [
        [evalHullRadiusAtY(bandY0) - 0.02 * S, bandY0],
        [evalHullRadiusAtY(bandY0) + 0.012 * S, bandY0],
        [evalHullRadiusAtY(bandY1) + 0.012 * S, bandY1],
        [evalHullRadiusAtY(bandY1) - 0.02 * S, bandY1]
    ];
    animGroup.add(makeMesh('pod_livery_band', makeLatheProfile(bandProfile, 32), matStripe));

    const shroudProfile = [
        [0, L.hullTopY - 0.02 * S],
        [L.rShoulder * 0.93, L.hullTopY - 0.02 * S],
        [L.rTop * 1.03, L.hullTopY + L.shroudH * 0.55],
        [L.rTop, L.topDeckY],
        [L.rDock * 0.92, L.topDeckY + 0.02 * S],
        [0, L.topDeckY + 0.02 * S]
    ];
    const upperShroud = markNamedPart(makeMesh('pod_upper_shroud', bakeConvexEdgeHighlight(makeLatheProfile(shroudProfile, 24)), matTrim));
    animGroup.add(upperShroud);

    // 3. Top-Down Parachute Bay Covers (3 radial hatches on upper shoulder)
    const chuteGeo = makeRoundedBox(0.30 * S, 0.06 * S, 0.24 * S, 0.014 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
        const rChute = (L.rShoulder + L.rTop) * 0.49;
        const chute = makeMesh(`pod_parachute_bay_${i + 1}`, chuteGeo, matHull);
        chute.position.set(Math.sin(ang) * rChute, L.hullTopY + L.shroudH * 0.36, Math.cos(ang) * rChute);
        chute.rotation.order = 'YXZ';
        chute.rotation.set(0.32, ang, 0);
        animGroup.add(chute);
    }
    chuteGeo.dispose();

    // 4. Chunky Clamp Lugs around Service Skirt (8x)
    const lugGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.12 * S, 0.016 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI * 2) / 8 + Math.PI / 8;
        const lug = makeMesh(`pod_skirt_clamp_${i + 1}`, lugGeo, matHardware);
        lug.position.set(Math.sin(ang) * (L.rBase * 1.005), L.hullBotY + 0.04 * S, Math.cos(ang) * (L.rBase * 1.005));
        lug.rotation.y = ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 5. Front Crew Hatch & Recessed Airlock Frame (+Z Face)
    const hatchCenterY = L.hullBotY + L.hullH * 0.44;
    const hatchR = evalHullRadiusAtY(hatchCenterY);
    const hatchW = 0.64 * S;
    const hatchH = 0.78 * S;
    const hatchGroup = makeGroup('pod_hatch_assembly');
    hatchGroup.position.set(0, hatchCenterY, hatchR - 0.04 * S);
    hatchGroup.rotation.x = -L.coneSlopeRad;
    animGroup.add(hatchGroup);

    const hatchFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(hatchW + 0.14 * S, hatchH + 0.14 * S, 0.16 * S, 0.065 * S, 0.11 * S, 0.016 * S, { upAxis: '+z' }));
    const hatchFrame = markNamedPart(makeMesh('pod_hatch_frame', hatchFrameGeo, matTrim));
    hatchGroup.add(hatchFrame);
    hatchFrameGeo.dispose();

    const airlockBack = makeMesh('pod_airlock_interior', makeRoundedBox(hatchW - 0.04 * S, hatchH - 0.04 * S, 0.04 * S, 0.01 * S, 1, 2.5), matShield);
    airlockBack.position.set(0, 0, -0.025 * S);
    hatchGroup.add(airlockBack);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', hatchGroup, [hatchW * 0.5 + 0.02 * S, 0, 0.065 * S], {
        role: 'door_hinge', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-110, 0] }
    }));
    const hatchDoorOffset = makeOffsetGroup(hatchPivot, 'hatch_door_offset', { pos: [-hatchW * 0.5 - 0.02 * S, 0, 0] });
    const hatchDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, 0.075 * S, 0.024 * S, 2, 2.5));
    const hatchDoor = markNamedPart(makeMesh('pod_hatch_door', hatchDoorGeo, matHull));
    hatchDoorOffset.add(hatchDoor);
    hatchDoorGeo.dispose();

    // Hatch viewport bezel + cabin glow + glass
    const hatchBezelGeo = makeLatheProfile([[0.12 * S, 0], [0.17 * S, 0], [0.17 * S, 0.045 * S], [0.12 * S, 0.055 * S], [0.12 * S, 0]], 16);
    hatchBezelGeo.rotateX(Math.PI * 0.5);
    const hatchBezel = makeMesh('pod_hatch_window_bezel', hatchBezelGeo, matTrim);
    hatchBezel.position.set(0, 0.14 * S, 0.025 * S);
    hatchDoorOffset.add(hatchBezel);
    hatchBezelGeo.dispose();

    const hatchBacking = makeMesh('pod_hatch_window_core', new THREE.CylinderGeometry(0.118 * S, 0.118 * S, 0.015 * S, 14), matCabinGlow, false);
    hatchBacking.rotation.x = Math.PI * 0.5;
    hatchBacking.position.set(0, 0.14 * S, 0.046 * S);
    hatchDoorOffset.add(hatchBacking);

    const hatchGlass = makeMesh('pod_hatch_window_glass', new THREE.CylinderGeometry(0.122 * S, 0.122 * S, 0.012 * S, 14), matGlass, false);
    hatchGlass.rotation.x = Math.PI * 0.5;
    hatchGlass.position.set(0, 0.14 * S, 0.062 * S);
    hatchDoorOffset.add(hatchGlass);

    const handleStem = makeMesh('pod_hatch_handle_stem', makeRoundedBox(0.05 * S, 0.05 * S, 0.07 * S, 0.01 * S, 1, 2.5), matHardware);
    handleStem.position.set(-hatchW * 0.28, -0.10 * S, 0.055 * S);
    const handleBar = makeMesh('pod_hatch_handle_bar', makeRoundedBox(0.04 * S, 0.20 * S, 0.036 * S, 0.01 * S, 1, 2.5), matHardware);
    handleBar.position.set(-hatchW * 0.28, -0.10 * S, 0.088 * S);
    hatchDoorOffset.add(handleStem, handleBar);

    // 512px Mission Emblem Decal above Hatch
    const matHullDecal = makeCanvasDecal('mat_pod_emblem_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(36, 36, w - 72, 34);
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CMD-07', w * 0.5, h * 0.56, w - 88);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('ORBITAL CREW POD', w * 0.5, h * 0.80, w - 88);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.10, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    const decalPlateY = L.hullBotY + L.hullH * 0.81;
    const decalPlateR = evalHullRadiusAtY(decalPlateY);
    const decalPlate = makeMesh('pod_emblem_plate', makeRoundedBox(0.46 * S, 0.23 * S, 0.04 * S, 0.01 * S, 1, 2.5), matTrim);
    decalPlate.position.set(0, decalPlateY, decalPlateR - 0.005 * S);
    decalPlate.rotation.x = -L.coneSlopeRad;
    animGroup.add(decalPlate);
    mountSurfaceDecal('pod_mission_emblem', decalPlate, matHullDecal, [0.42 * S, 0.20 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: decalPlate });

    // 6. Side Observation Viewports (Left & Right Flanks)
    const vpY = L.hullBotY + L.hullH * 0.58;
    const vpR = evalHullRadiusAtY(vpY);
    const vpBezelGeo = makeLatheProfile([[L.rWindow * 0.78, 0], [L.rWindow * 1.12, 0], [L.rWindow * 1.06, 0.07 * S], [L.rWindow * 0.78, 0.08 * S], [L.rWindow * 0.78, 0]], 18);
    vpBezelGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const ang = sgn * (Math.PI * 0.36);
        const vpGroup = makeGroup(`pod_viewport_${sgn > 0 ? 'l' : 'r'}`);
        vpGroup.position.set(Math.sin(ang) * (vpR - 0.02 * S), vpY, Math.cos(ang) * (vpR - 0.02 * S));
        vpGroup.rotation.order = 'YXZ';
        vpGroup.rotation.set(-L.coneSlopeRad, ang, 0);
        animGroup.add(vpGroup);

        vpGroup.add(makeMesh(`pod_vp_bezel_${sgn > 0 ? 'l' : 'r'}`, vpBezelGeo, matTrim));
        const vpCore = makeMesh(`pod_vp_core_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(L.rWindow * 0.76, L.rWindow * 0.76, 0.02 * S, 14), matCabinGlow, false);
        vpCore.rotation.x = Math.PI * 0.5;
        vpCore.position.z = 0.048 * S;
        vpGroup.add(vpCore);
        const vpGlass = makeMesh(`pod_vp_glass_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(L.rWindow * 0.78, L.rWindow * 0.78, 0.015 * S, 14), matGlass, false);
        vpGlass.rotation.x = Math.PI * 0.5;
        vpGlass.position.z = 0.068 * S;
        vpGroup.add(vpGlass);
    }
    vpBezelGeo.dispose();

    // 7. 4x Quad RCS Thruster Pods (45, 135, 225, 315 deg)
    const rcsY = L.hullBotY + L.hullH * 0.30;
    const rcsR = evalHullRadiusAtY(rcsY);
    const nozzleGeo = makeLatheProfile([[0, 0], [L.rThruster * 0.52, 0], [L.rThruster * 0.62, 0.04 * S], [L.rThruster * 1.0, 0.13 * S], [L.rThruster * 0.84, 0.13 * S], [0, 0.05 * S]], 12);
    const rcsHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.18 * S, 0.028 * S, 2, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const rcsGroup = makeGroup(`pod_rcs_quad_${i + 1}`);
        rcsGroup.position.set(Math.sin(ang) * (rcsR - 0.03 * S), rcsY, Math.cos(ang) * (rcsR - 0.03 * S));
        rcsGroup.rotation.order = 'YXZ';
        rcsGroup.rotation.set(-L.coneSlopeRad * 0.75, ang, 0);
        animGroup.add(rcsGroup);

        rcsGroup.add(makeMesh(`pod_rcs_housing_${i + 1}`, rcsHousingGeo, matTrim));
        for (const sgnY of [-1, 1]) {
            const noz = makeMesh(`pod_rcs_nozzle_${i + 1}_${sgnY > 0 ? 'u' : 'd'}`, nozzleGeo, matHardware);
            noz.position.set(0, sgnY * 0.08 * S, 0.04 * S);
            noz.rotation.x = sgnY > 0 ? 0.35 : Math.PI - 0.35;
            rcsGroup.add(noz);
        }
        const rcsLed = makeMesh(`pod_rcs_led_${i + 1}`, new THREE.SphereGeometry(0.028 * S, 8, 6), matGlow, false);
        rcsLed.position.set(0, 0, 0.095 * S);
        rcsGroup.add(rcsLed);

        addSocket(`thruster_fx_${i + 1}`, rcsGroup, [0, -0.18 * S, 0.09 * S], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
    }
    nozzleGeo.dispose();
    rcsHousingGeo.dispose();

    // 8. Rear Thermal Radiator Bay & Umbilical Pipe Ports (-Z Back-3/4 Polish)
    const rearY = L.hullBotY + L.hullH * 0.45;
    const rearR = evalHullRadiusAtY(rearY);
    const rearBayGroup = makeGroup('pod_rear_service_bay');
    rearBayGroup.position.set(0, rearY, -(rearR - 0.03 * S));
    rearBayGroup.rotation.order = 'YXZ';
    rearBayGroup.rotation.set(-L.coneSlopeRad, Math.PI, 0);
    animGroup.add(rearBayGroup);

    const radPanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.76 * S, 0.68 * S, 0.12 * S, 0.06 * S, 0.06 * S, 0.014 * S, { upAxis: '+z' }));
    rearBayGroup.add(markNamedPart(makeMesh('pod_radiator_bay', radPanelGeo, matTrim)));
    radPanelGeo.dispose();

    const louverGeo = makeRoundedBox(0.58 * S, 0.042 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const louver = makeMesh(`pod_radiator_louver_${f + 1}`, louverGeo, matHardware);
        louver.position.set(0, (-0.20 + f * 0.10) * S, 0.028 * S);
        rearBayGroup.add(louver);
    }
    louverGeo.dispose();

    // Twin Umbilical Pipe Flanges for port_a / port_b sockets
    const flangeGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.045 * S], [0.095 * S, 0.045 * S], [0.095 * S, 0.16 * S], [0, 0.16 * S]], 14);
    for (const sgn of [-1, 1]) {
        const portX = sgn * 0.46 * S;
        const portMesh = markNamedPart(makeMesh(`pod_umbilical_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim));
        portMesh.rotation.x = Math.PI * 0.5;
        portMesh.position.set(portX, -0.22 * S, 0.02 * S);
        rearBayGroup.add(portMesh);
        addSocket(sgn < 0 ? 'port_a' : 'port_b', rearBayGroup, [portX, -0.22 * S, 0.18 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    }
    flangeGeo.dispose();

    // Asymmetric Braided Umbilical Conduit on Port-Rear
    const conduitPts = [
        [0.44 * S, L.hullBotY + 0.14 * S, -(L.rBase * 0.88)],
        [0.52 * S, L.hullBotY + L.hullH * 0.25, -(evalHullRadiusAtY(L.hullBotY + L.hullH * 0.25) * 0.90)],
        [0.36 * S, rearY - 0.12 * S, -(rearR * 0.92)]
    ];
    animGroup.add(makeMesh('pod_umbilical_conduit', makeTaperedTube(conduitPts, [0.048 * S, 0.042 * S, 0.045 * S], 14, 10), matHardware));

    // 9. Hero Asymmetry: Port-Side EVA Telemetry Box + Circular Pressure Dial + Handrail Ladder
    const evaY = L.hullBotY + L.hullH * 0.46;
    const evaR = evalHullRadiusAtY(evaY);
    const evaGroup = makeGroup('pod_eva_station');
    evaGroup.position.set(evaR - 0.02 * S, evaY, 0.08 * S);
    evaGroup.rotation.order = 'YXZ';
    evaGroup.rotation.set(-L.coneSlopeRad, Math.PI * 0.5, 0);
    animGroup.add(evaGroup);

    const evaBox = markNamedPart(makeMesh('pod_eva_telemetry_box', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.44 * S, 0.14 * S, 0.02 * S, 2, 2.5)), matHardware));
    evaGroup.add(evaBox);

    const dialCylGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.115 * S, 0.036 * S], [0, 0.036 * S]], 16);
    dialCylGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('pod_eva_gauge_bezel', dialCylGeo, matTrim);
    dialBezel.position.set(0, 0.08 * S, 0.062 * S);
    evaGroup.add(dialBezel);
    dialCylGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_pod_o2_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('O2', w * 0.5, h * 0.78, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('pod_o2_pressure_dial', dialBezel, matDialDecal, [0.20 * S, 0.20 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: dialBezel });

    // EVA Handrails flanking the telemetry box
    for (const sgnX of [-1, 1]) {
        const railX = sgnX * 0.25 * S;
        makeStrutBetween(`pod_eva_rail_v_${sgnX > 0 ? 'l' : 'r'}`, [railX, -0.24 * S, 0.11 * S], [railX, 0.24 * S, 0.11 * S], 0.018 * S, matDockMetal, { parent: evaGroup });
        makeStrutBetween(`pod_eva_rail_t_${sgnX > 0 ? 'l' : 'r'}`, [railX, 0.22 * S, -0.02 * S], [railX, 0.22 * S, 0.11 * S], 0.016 * S, matDockMetal, { parent: evaGroup });
        makeStrutBetween(`pod_eva_rail_b_${sgnX > 0 ? 'l' : 'r'}`, [railX, -0.22 * S, -0.02 * S], [railX, -0.22 * S, 0.11 * S], 0.016 * S, matDockMetal, { parent: evaGroup });
    }

    // 10. Primary Rotary Mechanism: Upper Geared Docking Collar (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.topDeckY + 0.09 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const dockCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rDock, L.rDock * 0.84, 0.44), 0.11 * S, 0.014 * S, { axis: 'z', bevelSegments: 1 }));
    dockCogGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('pod_docking_gear_ring', dockCogGeo, matDockMetal)));
    dockCogGeo.dispose();

    const dockInnerGeo = makeLatheProfile([[0, -0.08 * S], [L.rDock * 0.72, -0.08 * S], [L.rDock * 0.72, 0.09 * S], [L.rDock * 0.58, 0.11 * S], [0, 0.11 * S]], 20);
    rotorPivot.add(makeMesh('pod_docking_hub', dockInnerGeo, matTrim));
    dockInnerGeo.dispose();

    const petalGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.055 * S, 0.012 * S, 1, 2.5);
    for (let p = 0; p < 3; p++) {
        const ang = (p * Math.PI * 2) / 3;
        const petal = makeMesh(`pod_dock_petal_${p + 1}`, petalGeo, matHardware);
        petal.position.set(Math.sin(ang) * (L.rDock * 0.62), 0.11 * S, Math.cos(ang) * (L.rDock * 0.62));
        petal.rotation.order = 'YXZ';
        petal.rotation.set(-0.28, ang, 0);
        rotorPivot.add(petal);
    }
    petalGeo.dispose();

    const dockGlowRing = makeMesh('pod_dock_beacon_ring', new THREE.TorusGeometry(L.rDock * 0.66, 0.022 * S, 8, 24), matGlow, false);
    dockGlowRing.rotation.x = Math.PI * 0.5;
    dockGlowRing.position.y = 0.068 * S;
    rotorPivot.add(dockGlowRing);

    if (hasDockingArray) {
        const probeGeo = makeLatheProfile([
            [0, 0.08 * S], [0.11 * S, 0.08 * S], [0.09 * S, 0.22 * S],
            [0.055 * S, 0.26 * S], [0.055 * S, 0.46 * S], [0.10 * S, 0.50 * S],
            [0.06 * S, 0.58 * S], [0, 0.60 * S]
        ], 14);
        rotorPivot.add(markNamedPart(makeMesh('pod_docking_probe', probeGeo, matDockMetal)));
        probeGeo.dispose();

        const probeTip = makeMesh('pod_probe_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
        probeTip.position.y = 0.62 * S;
        rotorPivot.add(probeTip);

        // Secondary Rotary Comms/Radar Dish Assembly on Starboard-Aft Pylon (clear of docking sweep)
        const mastBaseY = L.hullBotY + L.hullH * 0.72;
        const mastBaseR = evalHullRadiusAtY(mastBaseY);
        const mastAng = -Math.PI * 0.68;
        const mastRootPos = [Math.sin(mastAng) * (mastBaseR - 0.04 * S), mastBaseY, Math.cos(mastAng) * (mastBaseR - 0.04 * S)];
        const mastTopPos = [Math.sin(mastAng) * (mastBaseR + 0.34 * S), L.topDeckY + 0.10 * S, Math.cos(mastAng) * (mastBaseR + 0.34 * S)];
        makeStrutBetween('pod_comms_pylon', mastRootPos, mastTopPos, [0.058 * S, 0.044 * S], matTrim, { embed: 0.04 * S, parent: animGroup });

        const radarYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, mastTopPos, {
            role: 'radar_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const radarPedestal = makeMesh('pod_radar_yoke', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.02 * S, 1, 2.5), matDockMetal);
        radarPedestal.position.y = 0.08 * S;
        radarYawPivot.add(radarPedestal);

        const dishOffset = makeOffsetGroup(radarYawPivot, 'pod_dish_tilt_offset', { rot: [-0.52, 0, 0], pos: [0, 0.22 * S, 0.06 * S] });
        const dishProfile = [
            [0, -0.02 * S], [L.rDish * 0.35, 0.005 * S], [L.rDish * 0.75, 0.05 * S],
            [L.rDish, 0.11 * S], [L.rDish * 0.94, 0.125 * S], [L.rDish * 0.45, 0.04 * S], [0, 0.015 * S]
        ];
        const dishGeo = makeLatheProfile(dishProfile, 20);
        dishGeo.rotateX(Math.PI * 0.5);
        dishOffset.add(markNamedPart(makeMesh('pod_comms_dish', dishGeo, matHull)));
        dishGeo.dispose();

        makeStrutBetween('pod_dish_feed_arm', [0, 0, 0.01 * S], [0, 0, 0.24 * S], 0.016 * S, matHardware, { parent: dishOffset });
        const feedTip = makeMesh('pod_dish_feed_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
        feedTip.position.z = 0.25 * S;
        dishOffset.add(feedTip);
    }

    // 11. 4x Shock-Absorbing Landing Struts & Crush-Core Footpads (hasLandingStruts)
    if (hasLandingStruts) {
        const padProfile = [
            [0, 0], [L.rFootpad, 0], [L.rFootpad * 0.96, L.footpadH * 0.6],
            [L.rFootpad * 0.55, L.footpadH], [0, L.footpadH]
        ];
        const padGeo = makeLatheProfile(padProfile, 16);
        const bracketGeo = makeRoundedBox(0.16 * S, 0.18 * S, 0.18 * S, 0.02 * S, 1, 2.5);
        const rFootOrbit = L.rBase * 1.24;

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2 + Math.PI / 4;
            const sinA = Math.sin(ang);
            const cosA = Math.cos(ang);
            const tanX = cosA;
            const tanZ = -sinA;

            const upperAnchor = [sinA * (L.rBase * 0.88), L.hullBotY + 0.34 * S, cosA * (L.rBase * 0.88)];
            const lowerAnchorL = [sinA * (L.rBase * 0.94) + tanX * 0.22 * S, L.hullBotY + 0.04 * S, cosA * (L.rBase * 0.94) + tanZ * 0.22 * S];
            const lowerAnchorR = [sinA * (L.rBase * 0.94) - tanX * 0.22 * S, L.hullBotY + 0.04 * S, cosA * (L.rBase * 0.94) - tanZ * 0.22 * S];
            const footPos = [sinA * rFootOrbit, L.footpadH * 0.82, cosA * rFootOrbit];

            const bracket = makeMesh(`pod_leg_bracket_${i + 1}`, bracketGeo, matTrim);
            bracket.position.set(upperAnchor[0], upperAnchor[1], upperAnchor[2]);
            bracket.rotation.y = ang;
            animGroup.add(bracket);

            makeStrutBetween(`pod_landing_strut_${i + 1}`, upperAnchor, footPos, [0.056 * S, 0.042 * S], matDockMetal, { embed: 0.03 * S, parent: animGroup });
            makeStrutBetween(`pod_landing_brace_l_${i + 1}`, lowerAnchorL, footPos, 0.028 * S, matTrim, { embed: 0.025 * S, parent: animGroup });
            makeStrutBetween(`pod_landing_brace_r_${i + 1}`, lowerAnchorR, footPos, 0.028 * S, matTrim, { embed: 0.025 * S, parent: animGroup });

            const footPad = markNamedPart(makeMesh(`pod_landing_footpad_${i + 1}`, padGeo, matShield));
            footPad.position.set(sinA * rFootOrbit, 0, cosA * rFootOrbit);
            animGroup.add(footPad);
        }
        padGeo.dispose();
        bracketGeo.dispose();
    }

    // 12. Top Stack Socket & Analytical Colliders
    addSocket('top_stack', rotorPivot, [0, hasDockingArray ? 0.64 * S : 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });
    addAutoCollider([heatShield, mainHull, upperShroud], { name: 'col_pod_hull', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_pod_docking', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}