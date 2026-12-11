// Asset: rocket_crew_capsule | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Conical orbital crew module with ablative heat shield, rotary docking collar, recessed airlock hatch, RCS pods & comm dish.
export const meta = {
    id: 'rocket_crew_capsule',
    name: 'Rocket Crew Capsule',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'openable_hatch'],
    sceneTags: ['spacecraft', 'rocket', 'crew_capsule', 'orbital', 'space', 'aerospace', 'sci_fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_ceramic', options: ['apollo_ceramic', 'orbital_chrome', 'deep_space_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        capsuleHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.05 },
        thrusterPodCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 4, step: 2 },
        hasTelemetryArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apollo Ceramic Orbital', values: { colorway: 'apollo_ceramic', accentColor: '', capsuleHeight: 1.0, thrusterPodCount: 4, hasTelemetryArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Reentry Pod', values: { colorway: 'orbital_chrome', accentColor: '', capsuleHeight: 0.88, thrusterPodCount: 2, hasTelemetryArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Space Heavy Module', values: { colorway: 'deep_space_stealth', accentColor: '#FF9E2C', capsuleHeight: 1.18, thrusterPodCount: 4, hasTelemetryArray: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Orbit Telemetry', values: { colorway: 'apollo_ceramic', accentColor: '#00E5FF', capsuleHeight: 1.05, thrusterPodCount: 4, hasTelemetryArray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin-Pod Reconnaissance', values: { colorway: 'orbital_chrome', accentColor: '#FF3B6B', capsuleHeight: 0.94, thrusterPodCount: 2, hasTelemetryArray: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_service_module', 'lunar_lander_stage', 'launch_gantry_tower', 'space_station_docking_node'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_ceramic', 'orbital_chrome', 'deep_space_stealth'], 'apollo_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capsuleHeight = clamp(options.capsuleHeight, 0.88, 1.18, 1.0);
    const thrusterPodCount = clampInt(options.thrusterPodCount, 2, 4, 4);
    const hasTelemetryArray = options.hasTelemetryArray !== undefined ? Boolean(options.hasTelemetryArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, capsuleHeight, thrusterPodCount, hasTelemetryArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apollo_ceramic: { hull: '#EEF2F6', trim: '#3A414A', dock: '#C8D2DC', shield: '#342B28', accent: '#D6453A', glow: '#00E5FF', cabin: '#FF9E2C' },
        orbital_chrome: { hull: '#C2CCD6', trim: '#2E343D', dock: '#D4A24C', shield: '#2A2524', accent: '#2F6FD6', glow: '#00E5FF', cabin: '#FFB347' },
        deep_space_stealth: { hull: '#464F5C', trim: '#252A32', dock: '#9AA6B4', shield: '#1E1B1A', accent: '#E07A2F', glow: '#FF9E2C', cabin: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBase = 1.22 * S;
    const rTop = 0.56 * S;
    const footLift = 0.24 * S;
    const shieldH = 0.28 * S;
    const hullBotY = footLift + shieldH;
    const hullH = 1.72 * capsuleHeight * S;
    const hullTopY = hullBotY + hullH;
    const collarH = 0.22 * S;
    const dockY = hullTopY + collarH;
    const coneSlopeRad = Math.atan2(rBase - rTop, hullH);

    const L = strictLayout({
        S, capsuleHeight, thrusterPodCount, hasTelemetryArray,
        rBase, rTop, footLift, shieldH, hullBotY, hullH, hullTopY, collarH, dockY, coneSlopeRad,
        rDockOuter: 0.52 * S,
        rDockInner: 0.42 * S,
        hatchW: 0.56 * S,
        hatchH: 0.68 * S,
        hatchD: 0.14 * S,
        hatchY: hullBotY + hullH * 0.42,
        rPortWin: 0.17 * S,
        rHatchWin: 0.11 * S,
        rDish: 0.23 * S,
        rGauge: 0.11 * S
    });

    const evalHullRadius = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.hullBotY) / L.hullH));
        return L.rBase + (L.rTop - L.rBase) * u;
    };

    const matHull = makeMat('mat_cap_hull', 'primary_surface', {
        color: pal.hull,
        roughness: colorway === 'orbital_chrome' ? 0.28 : 0.42,
        metalness: colorway === 'orbital_chrome' ? 0.52 : 0.14,
        hdrMetalness: colorway === 'orbital_chrome' ? 0.86 : 0.34,
        clearcoat: 0.24, clearcoatRoughness: 0.26,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_cap_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matDock = makeMat('mat_cap_dock_metal', 'metal_hardware', {
        color: pal.dock, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matHardware = makeMat('mat_cap_hardware', 'metal_hardware', {
        color: pal.dock, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matShield = makeMat('mat_cap_heat_shield', 'stone_mineral', {
        color: pal.shield, roughness: 0.88, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matAccent = makeMat('mat_cap_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.48, metalness: 0.06
    });
    const matGlass = makeMat('mat_cap_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cap_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCabinGlow = makeMat('mat_cap_cabin_glow', 'emissive_core', {
        color: pal.cabin, roughness: 0.16, metalness: 0.06,
        emissive: pal.cabin, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.cabin, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.cabin, nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cap_hull) {
            matByName.mat_cap_hull.color.set(p.hull);
            setBasePbr(matByName.mat_cap_hull, {
                roughness: applied.colorway === 'orbital_chrome' ? 0.28 : 0.42,
                metalness: applied.colorway === 'orbital_chrome' ? 0.52 : 0.14,
                hdrMetalness: applied.colorway === 'orbital_chrome' ? 0.86 : 0.34
            });
        }
        if (matByName.mat_cap_trim) matByName.mat_cap_trim.color.set(p.trim);
        if (matByName.mat_cap_dock_metal) matByName.mat_cap_dock_metal.color.set(p.dock);
        if (matByName.mat_cap_hardware) matByName.mat_cap_hardware.color.set(p.dock);
        if (matByName.mat_cap_heat_shield) matByName.mat_cap_heat_shield.color.set(p.shield);
        if (matByName.mat_cap_accent) matByName.mat_cap_accent.color.set(p.accent);
        if (matByName.mat_cap_beacon) {
            matByName.mat_cap_beacon.color.set(g);
            setDayEmissive(matByName.mat_cap_beacon, g, 0.32);
            setNightEmissive(matByName.mat_cap_beacon, g, 1.65);
        }
        if (matByName.mat_cap_cabin_glow) {
            matByName.mat_cap_cabin_glow.color.set(p.cabin);
            setDayEmissive(matByName.mat_cap_cabin_glow, p.cabin, 0.22);
            setNightEmissive(matByName.mat_cap_cabin_glow, p.cabin, 1.35);
        }
    });

    const shieldGeo = makeLatheProfile([
        [0, L.footLift - 0.08 * S],
        [0.45 * S, L.footLift - 0.05 * S],
        [0.92 * S, L.footLift + 0.04 * S],
        [L.rBase + 0.04 * S, L.footLift + 0.17 * S],
        [L.rBase + 0.03 * S, L.hullBotY + 0.02 * S],
        [0, L.hullBotY + 0.02 * S]
    ], 28);
    const heatShield = markNamedPart(makeMesh('capsule_heat_shield', shieldGeo, matShield));
    animGroup.add(heatShield);
    shieldGeo.dispose();

    const tpsRingGeo = makeLatheProfile([
        [0, L.hullBotY - 0.03 * S],
        [L.rBase + 0.055 * S, L.hullBotY - 0.03 * S],
        [L.rBase + 0.065 * S, L.hullBotY + 0.04 * S],
        [L.rBase + 0.025 * S, L.hullBotY + 0.11 * S],
        [0, L.hullBotY + 0.11 * S]
    ], 28);
    animGroup.add(markNamedPart(makeMesh('capsule_tps_ring', tpsRingGeo, matTrim)));
    tpsRingGeo.dispose();

    const hullGeo = makeLatheProfile([
        [0, L.hullBotY + 0.06 * S],
        [L.rBase, L.hullBotY + 0.06 * S],
        [L.rBase - 0.02 * S, L.hullBotY + 0.14 * S],
        [L.rTop + 0.04 * S, L.hullTopY - 0.08 * S],
        [L.rTop, L.hullTopY + 0.02 * S],
        [0, L.hullTopY + 0.02 * S]
    ], 28);
    const hullMesh = markNamedPart(makeMesh('capsule_pressure_hull', hullGeo, matHull));
    animGroup.add(hullMesh);
    hullGeo.dispose();

    const accentBandY0 = L.hullBotY + L.hullH * 0.13;
    const accentBandY1 = accentBandY0 + 0.14 * S;
    const bandGeo = makeLatheProfile([
        [0, accentBandY0],
        [evalHullRadius(accentBandY0) + 0.012 * S, accentBandY0],
        [evalHullRadius(accentBandY1) + 0.012 * S, accentBandY1],
        [0, accentBandY1]
    ], 28);
    animGroup.add(markNamedPart(makeMesh('capsule_livery_band', bandGeo, matAccent)));
    bandGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.hullTopY - 0.02 * S],
        [L.rTop + 0.045 * S, L.hullTopY - 0.02 * S],
        [L.rTop + 0.045 * S, L.hullTopY + 0.09 * S],
        [L.rTop - 0.02 * S, L.dockY + 0.01 * S],
        [0, L.dockY + 0.01 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('capsule_upper_collar', collarGeo, matTrim)));
    collarGeo.dispose();

    const footPadGeo = makeLatheProfile([
        [0, 0],
        [0.19 * S, 0],
        [0.17 * S, 0.055 * S],
        [0.11 * S, 0.075 * S],
        [0, 0.075 * S]
    ], 14);
    const footAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (let i = 0; i < 4; i++) {
        const a = footAngles[i];
        const fx = Math.sin(a) * (L.rBase + 0.06 * S);
        const fz = Math.cos(a) * (L.rBase + 0.06 * S);
        const pad = makeMesh(`capsule_footpad_${i + 1}`, footPadGeo, matTrim);
        pad.position.set(fx, 0, fz);
        animGroup.add(pad);
        makeStrutBetween(
            `capsule_landing_strut_main_${i + 1}`,
            [Math.sin(a) * (L.rBase * 0.80), L.footLift + 0.08 * S, Math.cos(a) * (L.rBase * 0.80)],
            [fx, 0.05 * S, fz],
            [0.044 * S, 0.034 * S],
            matHardware,
            { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
        );
        makeStrutBetween(
            `capsule_landing_strut_brace_${i + 1}`,
            [Math.sin(a) * (L.rBase * 0.96), L.hullBotY + 0.02 * S, Math.cos(a) * (L.rBase * 0.96)],
            [fx, 0.055 * S, fz],
            [0.026 * S, 0.022 * S],
            matTrim,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }
    footPadGeo.dispose();

    const clampGeo = makeRoundedBox(0.08 * S, 0.10 * S, 0.07 * S, 0.014 * S, 1, 2.5);
    for (let c = 0; c < 8; c++) {
        const a = (c / 8) * Math.PI * 2 + Math.PI / 8;
        const clampMesh = makeMesh(`capsule_tps_clamp_${c + 1}`, clampGeo, matHardware);
        clampMesh.position.set(Math.sin(a) * (L.rBase + 0.045 * S), L.hullBotY + 0.03 * S, Math.cos(a) * (L.rBase + 0.045 * S));
        clampMesh.rotation.y = a;
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const chuteGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.11 * S, 0.022 * S, 2, 2.5);
    for (let p = 0; p < 4; p++) {
        const a = p * Math.PI * 0.5 + Math.PI * 0.25;
        const rChute = L.rTop + 0.02 * S;
        const chute = makeMesh(`capsule_chute_bay_${p + 1}`, chuteGeo, matHull);
        chute.position.set(Math.sin(a) * rChute, L.hullTopY + 0.04 * S, Math.cos(a) * rChute);
        chute.rotation.y = a;
        animGroup.add(chute);
    }
    chuteGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.dockY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const dockCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rDockOuter, L.rDockInner, 0.45), 0.11 * S, 0.014 * S, { axis: 'z', bevelSegments: 1 }));
    dockCogGeo.rotateX(Math.PI * 0.5);
    const dockRing = markNamedPart(makeMesh('capsule_docking_ring', dockCogGeo, matDock));
    dockRing.position.set(0, 0.055 * S, 0);
    rotorPivot.add(dockRing);
    dockCogGeo.dispose();

    const dockCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rDockInner * 0.94, 0],
        [L.rDockInner * 0.94, 0.13 * S],
        [L.rDockInner * 0.78, 0.17 * S],
        [0, 0.17 * S]
    ], 22);
    const dockCore = markNamedPart(makeMesh('capsule_dock_hatch', dockCoreGeo, matDock));
    rotorPivot.add(dockCore);
    dockCoreGeo.dispose();

    const petalGeo = makeRoundedBox(0.14 * S, 0.18 * S, 0.042 * S, 0.010 * S, 2, 2.5);
    for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2;
        const petal = makeMesh(`capsule_dock_petal_${k + 1}`, petalGeo, matDock);
        petal.position.set(Math.sin(a) * (L.rDockInner * 0.86), 0.16 * S, Math.cos(a) * (L.rDockInner * 0.86));
        petal.rotation.order = 'YXZ';
        petal.rotation.y = a;
        petal.rotation.x = -0.42;
        rotorPivot.add(petal);
    }
    petalGeo.dispose();

    const dockBeacon = makeMesh('capsule_dock_beacon', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
    dockBeacon.position.set(0, 0.185 * S, 0);
    rotorPivot.add(dockBeacon);

    const matDockReticle = makeCanvasDecal('mat_cap_dock_reticle', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C222B';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.16, h * 0.5); ctx2d.lineTo(w * 0.84, h * 0.5); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.16); ctx2d.lineTo(w * 0.5, h * 0.84); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
    mountSurfaceDecal('capsule_dock_target_decal', dockCore, matDockReticle, [L.rDockInner * 1.25, L.rDockInner * 1.25], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rotorPivot
    });

    const hatchMount = makeGroup('capsule_hatch_mount');
    const rAtHatch = evalHullRadius(L.hatchY);
    hatchMount.position.set(0, L.hatchY, rAtHatch - 0.02 * S);
    hatchMount.rotation.x = -L.coneSlopeRad;
    animGroup.add(hatchMount);

    const hatchFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.hatchW, L.hatchH, L.hatchD, 0.055 * S, 0.075 * S, 0.012 * S, { upAxis: '+z' }));
    const hatchFrame = markNamedPart(makeMesh('capsule_hatch_frame', hatchFrameGeo, matTrim));
    hatchFrame.position.set(0, 0, 0.02 * S);
    hatchMount.add(hatchFrame);
    hatchFrameGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', hatchMount, [L.hatchW * 0.44, 0, L.hatchD * 0.5 + 0.015 * S], {
        role: 'door_hinge', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-105, 0] }
    }));

    const hatchDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW * 0.84, L.hatchH * 0.84, 0.065 * S, 0.018 * S, 2, 2.5));
    const hatchDoor = markNamedPart(makeMesh('capsule_crew_hatch', hatchDoorGeo, matHull));
    hatchDoor.position.set(-L.hatchW * 0.44, 0, 0.015 * S);
    hatchPivot.add(hatchDoor);
    hatchDoorGeo.dispose();

    const handleGeo = makeRoundedBox(0.14 * S, 0.042 * S, 0.055 * S, 0.010 * S, 1, 2.5);
    const handle = makeMesh('capsule_hatch_handle', handleGeo, matAccent);
    handle.position.set(-L.hatchW * 0.72, -0.06 * S, 0.058 * S);
    hatchPivot.add(handle);
    handleGeo.dispose();

    const hatchWinRimGeo = makeLatheProfile([
        [0, 0],
        [L.rHatchWin + 0.032 * S, 0],
        [L.rHatchWin + 0.032 * S, 0.042 * S],
        [L.rHatchWin, 0.052 * S],
        [0, 0.052 * S]
    ], 16);
    hatchWinRimGeo.rotateX(Math.PI * 0.5);
    const hatchWinRim = makeMesh('capsule_hatch_window_rim', hatchWinRimGeo, matTrim);
    hatchWinRim.position.set(-L.hatchW * 0.44, 0.11 * S, 0.04 * S);
    hatchPivot.add(hatchWinRim);
    hatchWinRimGeo.dispose();

    const hatchGlowDisk = makeMesh('capsule_hatch_cabin_glow', new THREE.CylinderGeometry(L.rHatchWin * 0.88, L.rHatchWin * 0.88, 0.015 * S, 14), matCabinGlow, false);
    hatchGlowDisk.rotation.x = Math.PI * 0.5;
    hatchGlowDisk.position.set(-L.hatchW * 0.44, 0.11 * S, 0.086 * S);
    hatchPivot.add(hatchGlowDisk);

    const hatchGlass = makeMesh('capsule_hatch_window_glass', new THREE.SphereGeometry(L.rHatchWin * 0.96, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), matGlass, false);
    hatchGlass.rotation.x = Math.PI * 0.5;
    hatchGlass.scale.set(1, 0.35, 1);
    hatchGlass.position.set(-L.hatchW * 0.44, 0.11 * S, 0.088 * S);
    hatchPivot.add(hatchGlass);

    const plaqueY = L.hullBotY + L.hullH * 0.82;
    const plaqueMount = makeGroup('capsule_livery_mount');
    plaqueMount.position.set(0, plaqueY, evalHullRadius(plaqueY) - 0.006 * S);
    plaqueMount.rotation.x = -L.coneSlopeRad;
    animGroup.add(plaqueMount);

    const plaqueMesh = markNamedPart(makeMesh('capsule_livery_plate', makeRoundedBox(0.56 * S, 0.22 * S, 0.036 * S, 0.010 * S, 1, 2.6), matTrim));
    plaqueMount.add(plaqueMesh);

    const matLivery = makeCanvasDecal('mat_cap_livery', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(0, 0, w, 28);
        ctx2d.fillRect(0, h - 24, w, 24);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORBITAL-07', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 220, transparent: false, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.05, nightEmissive: glowHex, nightEmissiveIntensity: 0.45 });
    mountSurfaceDecal('capsule_mission_decal', plaqueMesh, matLivery, [0.50 * S, 0.18 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: plaqueMount
    });

    const portRimGeo = makeLatheProfile([
        [0, 0],
        [L.rPortWin + 0.048 * S, 0],
        [L.rPortWin + 0.048 * S, 0.075 * S],
        [L.rPortWin + 0.01 * S, 0.092 * S],
        [0, 0.092 * S]
    ], 18);
    portRimGeo.rotateX(Math.PI * 0.5);
    const portY = L.hullBotY + L.hullH * 0.54;
    const rAtPort = evalHullRadius(portY);
    for (const sgn of [-1, 1]) {
        const az = sgn * 0.94;
        const winGrp = makeGroup(`capsule_porthole_${sgn > 0 ? 'l' : 'r'}`);
        winGrp.position.set(Math.sin(az) * (rAtPort - 0.03 * S), portY, Math.cos(az) * (rAtPort - 0.03 * S));
        winGrp.rotation.order = 'YXZ';
        winGrp.rotation.y = az;
        winGrp.rotation.x = -L.coneSlopeRad;
        animGroup.add(winGrp);

        winGrp.add(makeMesh(`capsule_porthole_rim_${sgn > 0 ? 'l' : 'r'}`, portRimGeo, matTrim));
        const glowDisk = makeMesh(`capsule_porthole_glow_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(L.rPortWin * 0.90, L.rPortWin * 0.90, 0.015 * S, 16), matCabinGlow, false);
        glowDisk.rotation.x = Math.PI * 0.5;
        glowDisk.position.set(0, 0, 0.088 * S);
        winGrp.add(glowDisk);
        const glass = makeMesh(`capsule_porthole_glass_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(L.rPortWin * 0.98, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), matGlass, false);
        glass.rotation.x = Math.PI * 0.5;
        glass.scale.set(1, 0.42, 1);
        glass.position.set(0, 0, 0.090 * S);
        winGrp.add(glass);
    }
    portRimGeo.dispose();

    const rcsPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.22 * S, 0.042 * S, 2, 2.5));
    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [0.032 * S, 0],
        [0.056 * S, 0.11 * S],
        [0.044 * S, 0.11 * S],
        [0.022 * S, 0.02 * S],
        [0, 0.02 * S]
    ], 12);
    const podAngles = thrusterPodCount === 2
        ? [Math.PI * 0.5, -Math.PI * 0.5]
        : [Math.PI * 0.5, -Math.PI * 0.5, Math.PI * 0.78, -Math.PI * 0.78];
    const rcsY = L.hullBotY + L.hullH * 0.34;
    const rAtRcs = evalHullRadius(rcsY);
    for (let idx = 0; idx < podAngles.length; idx++) {
        const a = podAngles[idx];
        const podGrp = makeGroup(`capsule_rcs_pod_${idx + 1}`);
        podGrp.position.set(Math.sin(a) * (rAtRcs - 0.02 * S), rcsY, Math.cos(a) * (rAtRcs - 0.02 * S));
        podGrp.rotation.order = 'YXZ';
        podGrp.rotation.y = a;
        podGrp.rotation.x = -L.coneSlopeRad;
        animGroup.add(podGrp);

        podGrp.add(markNamedPart(makeMesh(`capsule_rcs_housing_${idx + 1}`, rcsPodGeo, matTrim)));
        for (const ny of [-0.09 * S, 0.09 * S]) {
            const noz = makeMesh(`capsule_rcs_nozzle_${idx + 1}_${ny > 0 ? 'u' : 'd'}`, nozzleGeo, matHardware);
            noz.rotation.x = ny > 0 ? 0.55 : Math.PI - 0.55;
            noz.position.set(0, ny, 0.08 * S);
            podGrp.add(noz);
        }
        const throatGlow = makeMesh(`capsule_rcs_glow_${idx + 1}`, new THREE.SphereGeometry(0.032 * S, 8, 6), matGlow, false);
        throatGlow.position.set(0, 0, 0.105 * S);
        podGrp.add(throatGlow);

        if (idx < 2) {
            addSocket(`thruster_fx_${idx + 1}`, animGroup, [
                Math.sin(a) * (rAtRcs + 0.14 * S),
                rcsY - 0.12 * S,
                Math.cos(a) * (rAtRcs + 0.14 * S)
            ], [0, a, 0], { accepts: ['vfx_thruster'] });
        }
    }
    rcsPodGeo.dispose();
    nozzleGeo.dispose();

    const rearBayY = L.hullBotY + L.hullH * 0.46;
    const rAtRear = evalHullRadius(rearBayY);
    const rearMount = makeGroup('capsule_rear_umbilical_mount');
    rearMount.position.set(0, rearBayY, -(rAtRear - 0.03 * S));
    rearMount.rotation.x = L.coneSlopeRad;
    animGroup.add(rearMount);

    const rearBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.62 * S, 0.64 * S, 0.14 * S, 0.055 * S, 0.065 * S, 0.012 * S, { upAxis: '-z' }));
    const rearBay = markNamedPart(makeMesh('capsule_umbilical_bay', rearBayGeo, matTrim));
    rearMount.add(rearBay);
    rearBayGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.032 * S],
        [0.068 * S, 0.032 * S],
        [0.068 * S, 0.12 * S],
        [0, 0.12 * S]
    ], 14);
    flangeGeo.rotateX(-Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const portMesh = makeMesh(`capsule_umbilical_port_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matHardware);
        portMesh.position.set(sx * 0.15 * S, -0.13 * S, -0.04 * S);
        rearMount.add(portMesh);

        const conduitGeo = makeTaperedTube([
            [sx * 0.15 * S, -0.18 * S, -0.04 * S],
            [sx * 0.18 * S, -0.34 * S, -0.08 * S],
            [sx * 0.14 * S, -0.48 * S, 0.06 * S]
        ], 0.028 * S, 10, 8);
        rearMount.add(makeMesh(`capsule_umbilical_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matAccent));
        conduitGeo.dispose();
    }
    flangeGeo.dispose();

    const louverGeo = makeRoundedBox(0.46 * S, 0.032 * S, 0.06 * S, 0.008 * S, 1, 2.5);
    for (let lv = 0; lv < 3; lv++) {
        const louver = makeMesh(`capsule_rear_louver_${lv + 1}`, louverGeo, matHardware);
        louver.position.set(0, 0.02 * S + lv * 0.085 * S, -0.055 * S);
        rearMount.add(louver);
    }
    louverGeo.dispose();

    const gaugeCylGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge + 0.022 * S, 0],
        [L.rGauge + 0.022 * S, 0.045 * S],
        [L.rGauge, 0.052 * S],
        [0, 0.052 * S]
    ], 16);
    gaugeCylGeo.rotateX(-Math.PI * 0.5);
    const gaugeBody = makeMesh('capsule_rear_gauge_body', gaugeCylGeo, matHardware);
    gaugeBody.position.set(0, 0.42 * S, 0.04 * S);
    rearMount.add(gaugeBody);
    gaugeCylGeo.dispose();

    const matRearGauge = makeCanvasDecal('mat_cap_rear_gauge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#141920';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('capsule_rear_pressure_gauge', gaugeBody, matRearGauge, [L.rGauge * 1.75, L.rGauge * 1.75], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rearMount
    });

    const railY0 = L.hullBotY + L.hullH * 0.26;
    const railY1 = L.hullBotY + L.hullH * 0.68;
    const railGeo = makeTaperedTube([
        [-(evalHullRadius(railY0) - 0.02 * S), railY0, 0.24 * S],
        [-(evalHullRadius(railY0) + 0.09 * S), railY0 + 0.04 * S, 0.24 * S],
        [-(evalHullRadius(railY1) + 0.09 * S), railY1 - 0.04 * S, 0.24 * S],
        [-(evalHullRadius(railY1) - 0.02 * S), railY1, 0.24 * S]
    ], 0.022 * S, 12, 8);
    animGroup.add(markNamedPart(makeMesh('capsule_eva_handrail', railGeo, matAccent)));
    railGeo.dispose();

    const strobeY = L.hullBotY + L.hullH * 0.76;
    const strobeX = -(evalHullRadius(strobeY) + 0.015 * S);
    const strobeBase = makeMesh('capsule_strobe_housing', makeRoundedBox(0.09 * S, 0.14 * S, 0.11 * S, 0.018 * S, 1, 2.5), matTrim);
    strobeBase.position.set(strobeX, strobeY, 0);
    const strobeLens = makeMesh('capsule_strobe_lens', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false);
    strobeLens.position.set(strobeX - 0.045 * S, strobeY, 0);
    animGroup.add(strobeBase, strobeLens);

    if (hasTelemetryArray) {
        const mastBaseY = L.hullBotY + L.hullH * 0.74;
        const mastBaseR = evalHullRadius(mastBaseY);
        const mastAz = 2.05;
        const mastRootPos = [Math.sin(mastAz) * (mastBaseR - 0.03 * S), mastBaseY, Math.cos(mastAz) * (mastBaseR - 0.03 * S)];
        const mastTipPos = [Math.sin(mastAz) * (mastBaseR + 0.34 * S), mastBaseY + 0.26 * S, Math.cos(mastAz) * (mastBaseR + 0.34 * S)];

        const bracket = makeMesh('capsule_comm_bracket', makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.02 * S, 1, 2.5), matTrim);
        bracket.position.set(mastRootPos[0], mastRootPos[1], mastRootPos[2]);
        animGroup.add(bracket);

        makeStrutBetween('capsule_comm_mast', mastRootPos, mastTipPos, [0.032 * S, 0.026 * S], matHardware, {
            embed: 0.025 * S, radialSeg: 10, parent: animGroup
        });

        const dishPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, mastTipPos, {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const dishHub = makeMesh('capsule_comm_hub', makeLatheProfile([[0, -0.04 * S], [0.055 * S, -0.04 * S], [0.055 * S, 0.06 * S], [0, 0.06 * S]], 12), matDock);
        dishPivot.add(dishHub);

        const dishGeo = makeLatheProfile([
            [0, 0.03 * S],
            [L.rDish * 0.45, 0.05 * S],
            [L.rDish * 0.85, 0.11 * S],
            [L.rDish, 0.15 * S],
            [L.rDish * 0.94, 0.16 * S],
            [L.rDish * 0.42, 0.075 * S],
            [0, 0.055 * S]
        ], 18);
        const dishMesh = markNamedPart(makeMesh('capsule_comm_dish', dishGeo, matDock));
        dishMesh.position.set(0, 0.03 * S, 0);
        dishPivot.add(dishMesh);
        dishGeo.dispose();

        const feedMast = makeMesh('capsule_comm_feed', makeLatheProfile([[0, 0.05 * S], [0.018 * S, 0.05 * S], [0.012 * S, 0.22 * S], [0, 0.22 * S]], 8), matDock);
        const feedBeacon = makeMesh('capsule_comm_beacon', new THREE.SphereGeometry(0.032 * S, 8, 6), matGlow, false);
        feedBeacon.position.set(0, 0.23 * S, 0);
        dishPivot.add(feedMast, feedBeacon);
    }

    const rearWorldZ = -(rAtRear + 0.12 * S);
    const rearWorldY = rearBayY - 0.13 * S;
    addSocket('port_a', animGroup, [-0.15 * S, rearWorldY, rearWorldZ], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.15 * S, rearWorldY, rearWorldZ], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(hullMesh, { name: 'col_capsule_hull', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(heatShield, { name: 'col_capsule_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_capsule_docking', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}