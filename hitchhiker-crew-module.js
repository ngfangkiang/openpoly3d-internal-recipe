// Asset: hitchhiker_crew_module | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Cylindrical orbital crew habitat module with recessed EVA airlock hatch, rotary docking collar, portholes, and life-support bay.

export const meta = {
    id: 'hitchhiker_crew_module',
    name: 'Hitchhiker Crew Module',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'airlock_hatch'],
    sceneTags: ['space', 'station', 'habitat', 'crew_module', 'orbital', 'scifi', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'kerbal_slate', 'deep_space_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        moduleHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasExternalPods: { type: 'boolean', group: 'structure', default: true },
        hasCommsArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Standard',
            values: { colorway: 'orbital_white', accentColor: '', moduleHeight: 1.0, hasExternalPods: true, hasCommsArray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Core Canister',
            values: { colorway: 'kerbal_slate', accentColor: '', moduleHeight: 0.85, hasExternalPods: false, hasCommsArray: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep-Space Gold Extended',
            values: { colorway: 'deep_space_gold', accentColor: '', moduleHeight: 1.25, hasExternalPods: true, hasCommsArray: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Orbital Eclipse Active',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', moduleHeight: 1.05, hasExternalPods: true, hasCommsArray: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Slate Relay Variant',
            values: { colorway: 'kerbal_slate', accentColor: '#FF9E2C', moduleHeight: 0.95, hasExternalPods: false, hasCommsArray: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_docking_hub', 'solar_truss_array', 'eva_airlock_cupola', 'cryo_propellant_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'kerbal_slate', 'deep_space_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const moduleHeight = clamp(options.moduleHeight, 0.85, 1.25, 1.0);
    const hasExternalPods = options.hasExternalPods !== undefined ? Boolean(options.hasExternalPods) : true;
    const hasCommsArray = options.hasCommsArray !== undefined ? Boolean(options.hasCommsArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, moduleHeight, hasExternalPods, hasCommsArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: {
            hull: '#E4E8EE', trim: '#3A414A', steel: '#B8C4D0', rail: '#E86A24',
            rubber: '#262B33', glass: '#7CC6EE', cabin: '#FFB347', glow: '#00E5FF'
        },
        kerbal_slate: {
            hull: '#C6CED6', trim: '#2E343E', steel: '#A8B4C0', rail: '#E5B23A',
            rubber: '#22262E', glass: '#8FD3F4', cabin: '#FFC266', glow: '#FF9E2C'
        },
        deep_space_gold: {
            hull: '#4A5360', trim: '#2A3039', steel: '#D4A24C', rail: '#E6DEC8',
            rubber: '#1F242B', glass: '#82D4F5', cabin: '#FFAD42', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rHull: 1.12 * S,
        rDock: 0.84 * S,
        rRotorOuter: 0.72 * S,
        baseH: 0.16 * S,
        hullH: 1.78 * S * moduleHeight,
        hullMidY: 0.16 * S + 0.89 * S * moduleHeight,
        topCapY: 0.16 * S + 1.78 * S * moduleHeight,
        topRingY: 0.16 * S + 1.78 * S * moduleHeight + 0.17 * S,
        hatchW: 0.66 * S,
        hatchH: 1.02 * S,
        hatchY: 0.16 * S + 0.86 * S * moduleHeight,
        portX: 1.14 * S,
        portY: 0.16 * S + 0.78 * S * moduleHeight,
        rPor: 0.21 * S,
        rTank: 0.17 * S,
        rDish: 0.34 * S
    });

    const matHull = makeMat('mat_hab_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.56, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_hab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_hab_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_hab_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matRail = makeMat('mat_hab_handrail', 'cloth_accent', {
        color: pal.rail, roughness: 0.38, metalness: 0.30, hdrMetalness: 0.64
    });
    const matRubber = makeMat('mat_hab_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_hab_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matCabinGlow = makeMat('mat_hab_cabin_glow', 'emissive_core', {
        color: pal.cabin, roughness: 0.22, metalness: 0.04,
        emissive: pal.cabin, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: pal.cabin, dayEmissiveIntensity: 0.24,
        nightEmissive: pal.cabin, nightEmissiveIntensity: 1.35
    });
    const matBeacon = makeMat('mat_hab_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hab_hull) matByName.mat_hab_hull.color.set(p.hull);
        if (matByName.mat_hab_trim) matByName.mat_hab_trim.color.set(p.trim);
        if (matByName.mat_hab_steel) matByName.mat_hab_steel.color.set(p.steel);
        if (matByName.mat_hab_rotor) matByName.mat_hab_rotor.color.set(p.steel);
        if (matByName.mat_hab_handrail) matByName.mat_hab_handrail.color.set(p.rail);
        if (matByName.mat_hab_rubber) matByName.mat_hab_rubber.color.set(p.rubber);
        if (matByName.mat_hab_glass) matByName.mat_hab_glass.color.set(p.glass);
        if (matByName.mat_hab_cabin_glow) {
            matByName.mat_hab_cabin_glow.color.set(p.cabin);
            setDayEmissive(matByName.mat_hab_cabin_glow, p.cabin, 0.24);
            setNightEmissive(matByName.mat_hab_cabin_glow, p.cabin, 1.35);
        }
        if (matByName.mat_hab_beacon) {
            matByName.mat_hab_beacon.color.set(g);
            setDayEmissive(matByName.mat_hab_beacon, g, 0.34);
            setNightEmissive(matByName.mat_hab_beacon, g, 1.60);
        }
    });

    const segC = lodSeg(24, 16);
    const hullProfile = [
        [0, L.baseH - 0.02 * S],
        [L.rDock * 0.96, L.baseH - 0.02 * S],
        [L.rHull * 0.96, L.baseH + 0.06 * S],
        [L.rHull, L.baseH + 0.14 * S],
        [L.rHull, L.hullMidY - 0.12 * S],
        [L.rHull - 0.03 * S, L.hullMidY - 0.09 * S],
        [L.rHull - 0.03 * S, L.hullMidY + 0.09 * S],
        [L.rHull, L.hullMidY + 0.12 * S],
        [L.rHull, L.topCapY - 0.14 * S],
        [L.rHull * 0.96, L.topCapY - 0.05 * S],
        [L.rDock * 0.98, L.topCapY + 0.03 * S],
        [L.rDock * 0.90, L.topCapY + 0.09 * S],
        [0, L.topCapY + 0.09 * S]
    ];
    const hullMesh = markNamedPart(makeMesh('hab_main_hull', bakeConvexEdgeHighlight(makeLatheProfile(hullProfile, segC, null, 38)), matHull));
    animGroup.add(hullMesh);

    const baseDockGeo = makeLatheProfile([
        [0, 0], [L.rDock, 0], [L.rDock + 0.05 * S, 0.03 * S],
        [L.rDock + 0.05 * S, L.baseH * 0.62], [L.rHull * 0.92, L.baseH],
        [L.rHull * 0.92, L.baseH + 0.04 * S], [0, L.baseH + 0.04 * S]
    ], segC, null, 35);
    const baseDock = markNamedPart(makeMesh('hab_base_docking_ring', bakeConvexEdgeHighlight(baseDockGeo), matTrim));
    animGroup.add(baseDock);

    const padGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.16 * S, 0.022 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const pad = makeMesh(`hab_base_latch_${i + 1}`, padGeo, matRubber);
        pad.position.set(Math.cos(ang) * (L.rDock + 0.04 * S), 0.072 * S, Math.sin(ang) * (L.rDock + 0.04 * S));
        pad.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pad);
    }
    padGeo.dispose();

    const waistRingGeo = makeLatheProfile([
        [L.rHull - 0.035 * S, L.hullMidY - 0.08 * S],
        [L.rHull + 0.022 * S, L.hullMidY - 0.065 * S],
        [L.rHull + 0.022 * S, L.hullMidY + 0.065 * S],
        [L.rHull - 0.035 * S, L.hullMidY + 0.08 * S]
    ], segC, null, 35);
    animGroup.add(markNamedPart(makeMesh('hab_waist_band', waistRingGeo, matTrim)));

    const topCollarGeo = makeLatheProfile([
        [0, L.topCapY + 0.02 * S],
        [L.rDock + 0.04 * S, L.topCapY + 0.02 * S],
        [L.rDock + 0.04 * S, L.topCapY + 0.12 * S],
        [L.rDock - 0.04 * S, L.topCapY + 0.16 * S],
        [L.rRotorOuter + 0.04 * S, L.topCapY + 0.16 * S],
        [L.rRotorOuter + 0.04 * S, L.topCapY + 0.12 * S],
        [0, L.topCapY + 0.12 * S]
    ], segC, null, 35);
    const topCollar = markNamedPart(makeMesh('hab_top_docking_collar', bakeConvexEdgeHighlight(topCollarGeo), matTrim));
    animGroup.add(topCollar);

    const topCenterDeckGeo = makeLatheProfile([
        [0, L.topCapY + 0.10 * S],
        [0.44 * S, L.topCapY + 0.10 * S],
        [0.46 * S, L.topCapY + 0.14 * S],
        [0.44 * S, L.topCapY + 0.18 * S],
        [0, L.topCapY + 0.18 * S]
    ], lodSeg(18, 12), null, 35);
    const topCenterDeck = markNamedPart(makeMesh('hab_top_berthing_hatch', topCenterDeckGeo, matHull));
    animGroup.add(topCenterDeck);

    const matTopTarget = makeCanvasDecal('mat_hab_top_target', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E4E8EE';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.20, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.10); ctx2d.lineTo(w * 0.5, h * 0.90);
        ctx2d.moveTo(w * 0.10, h * 0.5); ctx2d.lineTo(w * 0.90, h * 0.5);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('hab_decal_top_target', topCenterDeck, matTopTarget, [0.70 * S, 0.70 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.topRingY, 0], {
        role: 'docking_ring_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorRingGeo = makeLatheProfile([
        [L.rRotorOuter - 0.12 * S, -0.04 * S],
        [L.rRotorOuter, -0.04 * S],
        [L.rRotorOuter, 0.045 * S],
        [L.rRotorOuter - 0.03 * S, 0.065 * S],
        [L.rRotorOuter - 0.12 * S, 0.065 * S],
        [L.rRotorOuter - 0.12 * S, -0.04 * S]
    ], segC, null, 35);
    rotorPivot.add(markNamedPart(makeMesh('hab_rotor_ring', bakeConvexEdgeHighlight(rotorRingGeo), matRotor)));

    const lugGeo = makeRoundedBox(0.11 * S, 0.095 * S, 0.13 * S, 0.016 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const lug = makeMesh(`hab_rotor_lug_${i + 1}`, lugGeo, matRotor);
        lug.position.set(Math.cos(ang) * (L.rRotorOuter - 0.055 * S), 0.075 * S, Math.sin(ang) * (L.rRotorOuter - 0.055 * S));
        lug.rotation.y = -ang;
        rotorPivot.add(lug);
    }
    lugGeo.dispose();

    const sensorGeo = makeRoundedBox(0.08 * S, 0.055 * S, 0.08 * S, 0.012 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const sen = makeMesh(`hab_rotor_sensor_${i + 1}`, sensorGeo, matBeacon, false);
        sen.position.set(Math.cos(ang) * (L.rRotorOuter - 0.055 * S), 0.072 * S, Math.sin(ang) * (L.rRotorOuter - 0.055 * S));
        rotorPivot.add(sen);
    }
    sensorGeo.dispose();

    const vestW = L.hatchW + 0.20 * S;
    const vestH = L.hatchH + 0.20 * S;
    const vestD = 0.28 * S;
    const vestibule = markNamedPart(makeMesh(
        'hab_airlock_vestibule',
        bakeConvexEdgeHighlight(makeRecessedPanel(vestW, vestH, vestD, 0.085 * S, 0.14 * S, 0.018 * S, { upAxis: '+z' })),
        matTrim
    ));
    vestibule.position.set(0, L.hatchY, L.rHull + 0.04 * S);
    animGroup.add(vestibule);

    const innerSeal = makeMesh('hab_airlock_inner_seal', makeRoundedBox(L.hatchW * 0.90, L.hatchH * 0.90, 0.03 * S, 0.012 * S, 1, 2.5), matRubber);
    innerSeal.position.set(0, L.hatchY, L.rHull + 0.055 * S);
    animGroup.add(innerSeal);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', animGroup, [-L.hatchW * 0.48, L.hatchY, L.rHull + 0.175 * S], {
        role: 'door_hinge', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-105, 0] }
    }));
    const hatchDoor = markNamedPart(makeMesh(
        'hab_hatch_door',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW * 0.95, L.hatchH * 0.95, 0.075 * S, 0.022 * S, 2, 2.45)),
        matHull
    ));
    hatchDoor.position.set(L.hatchW * 0.48, 0, 0.028 * S);
    hatchPivot.add(hatchDoor);

    const hWinFrameGeo = new THREE.TorusGeometry(0.145 * S, 0.024 * S, 8, 16);
    const hWinFrame = makeMesh('hab_hatch_viewport_frame', hWinFrameGeo, matTrim);
    hWinFrame.position.set(L.hatchW * 0.48, 0.18 * S, 0.072 * S);
    hatchPivot.add(hWinFrame);
    hWinFrameGeo.dispose();

    const hWinGlowGeo = makeLatheProfile([[0, 0], [0.132 * S, 0], [0.132 * S, 0.016 * S], [0, 0.016 * S]], 14);
    hWinGlowGeo.rotateX(Math.PI * 0.5);
    const hWinGlow = makeMesh('hab_hatch_viewport_glow', hWinGlowGeo, matCabinGlow, false);
    hWinGlow.position.set(L.hatchW * 0.48, 0.18 * S, 0.064 * S);
    hatchPivot.add(hWinGlow);

    const hWinGlassGeo = makeLatheProfile([[0, 0.024 * S], [0.095 * S, 0.020 * S], [0.136 * S, 0], [0, 0]], 14);
    hWinGlassGeo.rotateX(Math.PI * 0.5);
    const hWinGlass = makeMesh('hab_hatch_viewport_glass', hWinGlassGeo, matGlass, false);
    hWinGlass.position.set(L.hatchW * 0.48, 0.18 * S, 0.078 * S);
    hatchPivot.add(hWinGlass);

    const wheelRimGeo = new THREE.TorusGeometry(0.095 * S, 0.016 * S, 8, 14);
    const hatchWheel = makeMesh('hab_hatch_lock_wheel', wheelRimGeo, matSteel);
    hatchWheel.position.set(L.hatchW * 0.72, -0.14 * S, 0.092 * S);
    hatchPivot.add(hatchWheel);
    wheelRimGeo.dispose();

    const wheelStem = makeMesh('hab_hatch_lock_stem', makeRoundedBox(0.036 * S, 0.036 * S, 0.055 * S, 0.008 * S, 1, 2.4), matTrim);
    wheelStem.position.set(L.hatchW * 0.72, -0.14 * S, 0.068 * S);
    hatchPivot.add(wheelStem);

    const hingeGeo = makeRoundedBox(0.055 * S, 0.11 * S, 0.065 * S, 0.012 * S, 1, 2.4);
    for (const sy of [-0.30, 0.30]) {
        const hinge = makeMesh(`hab_hatch_hinge_${sy > 0 ? 'top' : 'bot'}`, hingeGeo, matSteel);
        hinge.position.set(-L.hatchW * 0.49, L.hatchY + sy * S, L.rHull + 0.185 * S);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const matHatchDecal = makeCanvasDecal('mat_hab_hatch_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E86A24';
        ctx2d.fillRect(16, 16, w - 32, 34);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CREW HATCH · 04', w * 0.5, 42, w - 44);
        ctx2d.fillStyle = '#D0DAE5';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('PPD-10 HABITAT', w * 0.5, 86, w - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(24, 102, w - 48, 12);
    }, { width: 256, height: 128, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.75 });
    mountSurfaceDecal('hab_decal_hatch_plate', hatchDoor, matHatchDecal, [0.44 * S, 0.20 * S], {
        face: '+z', offsetUV: [0, -0.30 * S], surfaceOffset: 0.005 * S, parent: hatchPivot
    });

    for (const sgn of [-1, 1]) {
        const rx = sgn * (vestW * 0.5 + 0.09 * S);
        const zHull = Math.sqrt(Math.max(0.1, L.rHull * L.rHull - rx * rx));
        const railPts = [
            [rx, L.hatchY - 0.38 * S, zHull - 0.03 * S],
            [rx, L.hatchY - 0.38 * S, zHull + 0.09 * S],
            [rx, L.hatchY + 0.38 * S, zHull + 0.09 * S],
            [rx, L.hatchY + 0.38 * S, zHull - 0.03 * S]
        ];
        const rail = makeMesh(`hab_eva_handrail_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(railPts, 0.020 * S, 14, 8), matRail);
        animGroup.add(rail);
    }

    const porFrameGeo = makeLatheProfile([
        [L.rPor * 0.76, -0.06 * S], [L.rPor + 0.055 * S, -0.06 * S],
        [L.rPor + 0.055 * S, 0.055 * S], [L.rPor + 0.02 * S, 0.085 * S],
        [L.rPor * 0.78, 0.085 * S], [L.rPor * 0.76, 0.02 * S], [L.rPor * 0.76, -0.06 * S]
    ], lodSeg(18, 12), null, 35);
    const porGlowGeo = makeLatheProfile([[0, 0.02 * S], [L.rPor * 0.78, 0.02 * S], [L.rPor * 0.78, 0.04 * S], [0, 0.04 * S]], 14);
    const porGlassGeo = makeLatheProfile([[0, 0.088 * S], [L.rPor * 0.58, 0.082 * S], [L.rPor * 0.80, 0.050 * S], [0, 0.050 * S]], 14);

    for (const sgn of [-1, 1]) {
        const ang = sgn * Math.PI * 0.30;
        const px = Math.sin(ang) * (L.rHull - 0.01 * S);
        const pz = Math.cos(ang) * (L.rHull - 0.01 * S);
        const py = L.hullMidY + 0.34 * S * moduleHeight;
        const rotY = ang;

        const pFrame = markNamedPart(makeMesh(`hab_porthole_frame_${sgn > 0 ? 'l' : 'r'}`, porFrameGeo, matTrim));
        pFrame.position.set(px, py, pz);
        pFrame.rotation.set(Math.PI * 0.5, 0, -rotY);
        animGroup.add(pFrame);

        const pGlow = makeMesh(`hab_porthole_glow_${sgn > 0 ? 'l' : 'r'}`, porGlowGeo, matCabinGlow, false);
        pGlow.position.set(px, py, pz);
        pGlow.rotation.set(Math.PI * 0.5, 0, -rotY);
        animGroup.add(pGlow);

        const pGlass = makeMesh(`hab_porthole_glass_${sgn > 0 ? 'l' : 'r'}`, porGlassGeo, matGlass, false);
        pGlass.position.set(px, py, pz);
        pGlass.rotation.set(Math.PI * 0.5, 0, -rotY);
        animGroup.add(pGlass);
    }
    porFrameGeo.dispose();
    porGlowGeo.dispose();
    porGlassGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, -0.06 * S], [0.16 * S, -0.06 * S], [0.16 * S, 0.08 * S],
        [0.21 * S, 0.08 * S], [0.21 * S, 0.13 * S], [0.14 * S, 0.13 * S],
        [0.14 * S, 0.16 * S], [0, 0.16 * S]
    ], lodSeg(16, 10), null, 35);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`hab_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel));
        port.position.set(sgn * L.portX, L.portY, 0);
        port.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const aftBox = markNamedPart(makeMesh(
        'hab_aft_service_bay',
        bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 1.06 * S * moduleHeight, 0.26 * S, 0.03 * S, 2, 2.5)),
        matTrim
    ));
    aftBox.position.set(0, L.hullMidY, -(L.rHull - 0.02 * S));
    animGroup.add(aftBox);

    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.72, 0.03 * S], [L.rTank, 0.12 * S],
        [L.rTank, 0.70 * S * moduleHeight], [L.rTank * 0.72, 0.79 * S * moduleHeight],
        [0, 0.82 * S * moduleHeight]
    ], lodSeg(14, 10), null, 35);
    const strapGeo = makeRoundedBox(0.38 * S, 0.055 * S, 0.24 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-0.26, 0.26]) {
        const tank = markNamedPart(makeMesh(`hab_aft_cryo_tank_${sx > 0 ? 'l' : 'r'}`, tankGeo, matSteel));
        tank.position.set(sx * S, L.hullMidY - 0.42 * S * moduleHeight, -(L.rHull + 0.14 * S));
        animGroup.add(tank);

        const strap = makeMesh(`hab_aft_tank_bracket_${sx > 0 ? 'l' : 'r'}`, strapGeo, matRubber);
        strap.position.set(sx * S, L.hullMidY, -(L.rHull + 0.12 * S));
        animGroup.add(strap);
    }
    tankGeo.dispose();
    strapGeo.dispose();

    const finGeo = makeRoundedBox(0.84 * S, 0.035 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`hab_aft_radiator_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(0, L.hullMidY + (0.28 + f * 0.085) * S * moduleHeight, -(L.rHull + 0.13 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const pipePts = [
        [-0.26 * S, L.hullMidY + 0.42 * S * moduleHeight, -(L.rHull + 0.14 * S)],
        [-0.26 * S, L.hullMidY + 0.50 * S * moduleHeight, -(L.rHull + 0.06 * S)],
        [0.26 * S, L.hullMidY + 0.50 * S * moduleHeight, -(L.rHull + 0.06 * S)],
        [0.26 * S, L.hullMidY + 0.42 * S * moduleHeight, -(L.rHull + 0.14 * S)]
    ];
    animGroup.add(makeMesh('hab_aft_coolant_pipe', makeTaperedTube(pipePts, 0.026 * S, 14, 8), matRail));

    const matAftDecal = makeCanvasDecal('mat_hab_aft_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E5B23A';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E5B23A';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LIFE SUPPORT · O2/N2', w * 0.5, 50, w - 36);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('101.3 kPa  |  21.4 C', w * 0.5, 92, w - 36);
    }, { width: 320, height: 128, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.90 });
    mountSurfaceDecal('hab_decal_aft_telemetry', aftBox, matAftDecal, [0.68 * S, 0.24 * S], {
        face: '-z', offsetUV: [0, -0.34 * S * moduleHeight], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const navBase = makeMesh('hab_nav_beacon_base', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.055 * S, 0.06 * S], [0, 0.06 * S]], 10), matTrim);
    navBase.position.set(0.46 * S, L.topCapY + 0.02 * S, 0.78 * S);
    const navLamp = makeMesh('hab_nav_beacon_lamp', new THREE.SphereGeometry(0.052 * S, 10, 8), matBeacon, false);
    navLamp.position.set(0.46 * S, L.topCapY + 0.11 * S, 0.78 * S);
    animGroup.add(navBase, navLamp);

    if (hasExternalPods) {
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.78 * S * moduleHeight, 0.44 * S, 0.036 * S, 2, 2.45));
        const cradleGeo = makeRoundedBox(0.16 * S, 0.14 * S, 0.48 * S, 0.018 * S, 1, 2.5);
        const ledGeo = makeRoundedBox(0.03 * S, 0.14 * S, 0.06 * S, 0.006 * S, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const podX = sgn * (L.rHull + 0.10 * S);
            const podZ = -0.38 * S;
            const podY = L.baseH + 0.52 * S * moduleHeight;

            const pod = markNamedPart(makeMesh(`hab_battery_pod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matHull));
            pod.position.set(podX, podY, podZ);
            pod.rotation.y = sgn * 0.30;
            animGroup.add(pod);

            const cradle = makeMesh(`hab_pod_cradle_${sgn > 0 ? 'l' : 'r'}`, cradleGeo, matTrim);
            cradle.position.set(sgn * (L.rHull + 0.02 * S), podY, podZ);
            cradle.rotation.y = sgn * 0.30;
            animGroup.add(cradle);

            const led = makeMesh(`hab_pod_status_led_${sgn > 0 ? 'l' : 'r'}`, ledGeo, matBeacon, false);
            led.position.set(sgn * (L.rHull + 0.245 * S), podY + 0.20 * S * moduleHeight, podZ + 0.05 * S);
            led.rotation.y = sgn * 0.30;
            animGroup.add(led);
        }
        podGeo.dispose();
        cradleGeo.dispose();
        ledGeo.dispose();
    }

    if (hasCommsArray) {
        const anchorPt = [-0.82 * S, L.topCapY - 0.20 * S, -0.74 * S];
        const elbowPt = [-1.18 * S, L.topCapY + 0.26 * S, -0.96 * S];
        const dishPt = [-1.32 * S, L.topCapY + 0.46 * S, -1.04 * S];

        const boom = markNamedPart(makeStrutBetween('hab_comms_boom', anchorPt, elbowPt, 0.036 * S, matTrim, { embed: 0.04 * S, parent: animGroup }));
        const neck = makeStrutBetween('hab_comms_neck', elbowPt, dishPt, 0.026 * S, matSteel, { embed: 0.03 * S, parent: animGroup });
        const elbowJoint = makeMesh('hab_comms_elbow', new THREE.SphereGeometry(0.068 * S, 10, 8), matTrim);
        elbowJoint.position.set(elbowPt[0], elbowPt[1], elbowPt[2]);
        animGroup.add(elbowJoint);

        const dishGeo = makeLatheProfile([
            [0, 0], [0.08 * S, 0.006 * S], [L.rDish * 0.55, 0.045 * S],
            [L.rDish, 0.13 * S], [L.rDish * 0.96, 0.145 * S],
            [L.rDish * 0.52, 0.068 * S], [0, 0.032 * S]
        ], lodSeg(18, 12), null, 35);
        const dish = markNamedPart(makeMesh('hab_comms_dish', bakeConvexEdgeHighlight(dishGeo), matHull));
        dish.position.set(dishPt[0], dishPt[1], dishPt[2]);
        dish.rotation.set(-0.62, 0.52, 0.58);
        animGroup.add(dish);

        const feedHorn = makeMesh('hab_comms_feed_horn', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.016 * S, 0.22 * S], [0.042 * S, 0.26 * S], [0, 0.28 * S]], 10), matRail);
        feedHorn.position.set(dishPt[0], dishPt[1], dishPt[2]);
        feedHorn.rotation.copy(dish.rotation);
        animGroup.add(feedHorn);

        const strobe = makeMesh('hab_comms_strobe', new THREE.SphereGeometry(0.036 * S, 8, 8), matBeacon, false);
        strobe.position.set(elbowPt[0], elbowPt[1] + 0.12 * S, elbowPt[2]);
        animGroup.add(strobe);
        void boom;
        void neck;
    }

    addSocket('port_a', animGroup, [-(L.portX + 0.16 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX + 0.16 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.topRingY + 0.10 * S, 0], [0, 0, 0], { accepts: ['pipe_port', 'prop_small'] });
    addSocket('vfx_status', animGroup, [0.46 * S, L.topCapY + 0.14 * S, 0.78 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(hullMesh, { name: 'col_hab_hull', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(vestibule, { name: 'col_hab_airlock', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_hab_docking_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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