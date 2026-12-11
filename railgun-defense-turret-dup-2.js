// Asset: railgun_defense_turret | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + core_pivot + dual elevation pistons)
// Style: vinyl_chibi tactical defense turret with 360-deg sweep clearance & recessed tapered-shaft service hatch

export const meta = {
    id: 'railgun_defense_turret',
    name: 'Railgun Defense Turret',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'recoil_barrel', 'night_beacon'],
    sceneTags: ['turret', 'railgun', 'tower_defense', 'defense', 'scifi', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_slate', options: ['aegis_slate', 'vanguard_sand', 'crimson_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.95, step: 0.25 },
        coilCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasSideShieldsAndRadar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aegis Slate Railgun',
            values: { colorway: 'aegis_slate', accentColor: '', barrelLength: 2.35, coilCount: 4, hasSideShieldsAndRadar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Light Sentry',
            values: { colorway: 'vanguard_sand', accentColor: '', barrelLength: 1.85, coilCount: 3, hasSideShieldsAndRadar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Siege Railgun',
            values: { colorway: 'crimson_bastion', accentColor: '', barrelLength: 2.95, coilCount: 6, hasSideShieldsAndRadar: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Overcharge Mode',
            values: { colorway: 'aegis_slate', accentColor: '#00E5FF', barrelLength: 2.6, coilCount: 5, hasSideShieldsAndRadar: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Desert Cannon',
            values: { colorway: 'vanguard_sand', accentColor: '#FF9E2C', barrelLength: 2.1, coilCount: 4, hasSideShieldsAndRadar: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['plasma_mortar_tower', 'laser_prism_spire', 'fortified_command_bunker', 'armored_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_slate', 'vanguard_sand', 'crimson_bastion'], 'aegis_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.85, 2.95, 2.35);
    const coilCount = clampInt(options.coilCount, 3, 6, 4);
    const hasSideShieldsAndRadar = options.hasSideShieldsAndRadar !== undefined ? Boolean(options.hasSideShieldsAndRadar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, coilCount, hasSideShieldsAndRadar, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aegis_slate: { armor: '#4B5B6E', trim: '#2E3640', steel: '#B8C4D0', brass: '#D4A24C', stone: '#68707A', glow: '#00E5FF' },
        vanguard_sand: { armor: '#C2A878', trim: '#463E36', steel: '#B4BEC8', brass: '#D69F42', stone: '#7C7468', glow: '#FF9E2C' },
        crimson_bastion: { armor: '#8F343E', trim: '#2D313A', steel: '#C0CAD4', brass: '#DEB052', stone: '#626872', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const shaftH = 1.16 * S;
    const pedestalTopY = plinthH + shaftH - 0.02 * S;
    const slewH = 0.16 * S;
    const yawPivotY = pedestalTopY + slewH;
    const trunnionLocalY = 0.56 * S;
    const trunnionLocalZ = 0.10 * S;
    const barrelLen = barrelLength * S;
    const bustleH = 0.72 * S;
    const bustleTopY = 0.14 * S + bustleH;

    const L = strictLayout({
        S,
        rPlinth: 1.48 * S,
        plinthH,
        shaftW: 1.56 * S,
        shaftH,
        shaftD: 1.56 * S,
        shaftTaper: 0.88,
        pedestalTopY,
        rSlew: 0.78 * S,
        slewH,
        yawPivotY,
        deckH: 0.14 * S,
        cradleHalfW: 0.44 * S,
        trunnionLocalY,
        trunnionLocalZ,
        bustleW: 1.16 * S,
        bustleH,
        bustleD: 1.12 * S,
        bustleZ: -0.54 * S,
        bustleTopY,
        bustleCoreY: 0.50 * S,
        bustleCoreZ: -1.04 * S,
        rCore: 0.17 * S,
        rDrum: 0.24 * S,
        rBeacon: 0.075 * S,
        breechW: 0.66 * S,
        breechH: 0.54 * S,
        breechD: 0.88 * S,
        recoilBaseZ: 0.36 * S,
        recoilStroke: 0.28 * S,
        barrelLen,
        railGapY: 0.14 * S,
        railH: 0.12 * S,
        railW: 0.22 * S,
        coilCount,
        hasSideShieldsAndRadar
    });

    const smooth = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.45;

    const matConcrete = makeMat('mat_turret_concrete', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.03 });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.48, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_turret_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.18, hdrMetalness: 0.36, microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_turret_steel', 'metal_hardware', { color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matSlew = makeMat('mat_turret_slew', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlass = makeMat('mat_turret_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matEnergy = makeMat('mat_turret_energy', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.trim);
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_turret_concrete) matByName.mat_turret_concrete.color.set(p.stone);
        if (matByName.mat_turret_energy) {
            matByName.mat_turret_energy.color.set(g);
            setDayEmissive(matByName.mat_turret_energy, g, 0.35);
            setNightEmissive(matByName.mat_turret_energy, g, 1.55);
        }
    });

    const matHatchDecal = makeCanvasDecal('mat_turret_hatch_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        const stripeW = 36;
        for (let i = -h; i < w + h; i += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h - 76);
            ctx2d.lineTo(i + stripeW, h - 76);
            ctx2d.lineTo(i + stripeW + 64, h);
            ctx2d.lineTo(i + 64, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(28, 28, w - 56, h - 126);
        ctx2d.fillStyle = '#E8F0F8';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HV-RAIL', w * 0.5, 130, w - 80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('DEF-09', w * 0.5, 215, w - 80);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });

    const matRoofDecal = makeCanvasDecal('mat_turret_roof_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8EEF4';
        ctx2d.lineWidth = 16;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.62);
        ctx2d.lineTo(w * 0.50, h * 0.28);
        ctx2d.lineTo(w * 0.78, h * 0.62);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.32, h * 0.74);
        ctx2d.lineTo(w * 0.50, h * 0.52);
        ctx2d.lineTo(w * 0.68, h * 0.74);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.90, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.12 });

    // --- 1. OCTAGONAL FORTIFIED BASE & STATIC PEDESTAL ---
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(ang) * L.rPlinth, Math.sin(ang) * L.rPlinth]);
    }
    const plinthGeo = makeBeveledExtrude(octPts, L.plinthH, 0.03 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 });
    const plinthMesh = markNamedPart(makeMesh('turret_oct_plinth', plinthGeo, matConcrete));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const lowerCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.24 * S, 0.20 * S, L.shaftD + 0.24 * S, 0.04 * S, 2, smooth));
    const lowerCollar = makeMesh('turret_base_collar', lowerCollarGeo, matTrim);
    lowerCollar.position.set(0, L.plinthH + 0.08 * S, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.06 * S, 2, smooth, L.shaftTaper));
    const shaftMesh = markNamedPart(makeMesh('turret_pedestal_shaft', shaftGeo, matArmor));
    shaftMesh.position.set(0, L.plinthH - 0.02 * S + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 4 splayed corner stabilizer buttresses strictly within plinth radius
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.14 * S, 0], [0.46 * S, 0], [0.46 * S, 0.16 * S], [0.06 * S, 0.72 * S], [-0.14 * S, 0.72 * S]
    ], 0.24 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2 }));
    const boltGeo = makeRoundedBox(0.075 * S, 0.045 * S, 0.075 * S, 0.012 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const bGroup = makeMesh(`turret_buttress_${i + 1}`, buttressGeo, matTrim);
        bGroup.position.set(Math.sin(ang) * 0.84 * S, L.plinthH - 0.01 * S, Math.cos(ang) * 0.84 * S);
        bGroup.rotation.y = ang;
        animGroup.add(bGroup);

        const footBolt = makeMesh(`turret_anchor_bolt_${i + 1}`, boltGeo, matSteel);
        footBolt.position.set(Math.sin(ang) * 1.18 * S, L.plinthH + 0.16 * S, Math.cos(ang) * 1.18 * S);
        footBolt.rotation.y = ang;
        animGroup.add(footBolt);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    // Front recessed service hatch mounted proud of tapered shaft + interior decal
    const hatchGeo = makeRecessedPanel(0.66 * S, 0.68 * S, 0.18 * S, 0.07 * S, 0.09 * S, 0.016 * S);
    const hatchMesh = markNamedPart(makeMesh('turret_service_hatch', hatchGeo, matTrim));
    mountOnBounds(hatchMesh, shaftMesh, '+z', 0.015 * S, [0, -0.06 * S, 0], animGroup);
    mountSurfaceDecal('turret_hatch_decal', hatchMesh, matHatchDecal, [0.46 * S, 0.48 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.09 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });
    hatchGeo.dispose();

    // Rear low-profile power radiator & vents on pedestal (strictly below yawPivotY - 0.14*S)
    const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.62 * S, 0.24 * S, 0.03 * S, 2, smooth));
    const rearBox = makeMesh('turret_pedestal_radiator', rearBoxGeo, matTrim);
    mountOnBounds(rearBox, shaftMesh, '-z', 0.02 * S, [0, -0.10 * S, 0], animGroup);
    rearBoxGeo.dispose();

    const ventFinGeo = makeRoundedBox(0.68 * S, 0.036 * S, 0.06 * S, 0.008 * S, 1, 2.6);
    for (let v = 0; v < 4; v++) {
        const fin = makeMesh(`turret_base_vent_${v + 1}`, ventFinGeo, matSteel);
        fin.position.set(0, L.plinthH + 0.26 * S + v * 0.12 * S, -(L.shaftD * 0.5 + 0.18 * S));
        animGroup.add(fin);
    }
    ventFinGeo.dispose();

    // Static asymmetric left-side power conduit flange (strictly below yawPivotY - 0.18*S)
    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.05 * S], [0.11 * S, 0.05 * S], [0.11 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    const portFlange = markNamedPart(makeMesh('turret_power_port', portFlangeGeo, matBrass));
    portFlange.rotation.z = Math.PI * 0.5;
    portFlange.position.set(-(L.shaftW * 0.5 - 0.02 * S), L.plinthH + 0.34 * S, 0);
    animGroup.add(portFlange);
    portFlangeGeo.dispose();

    // Machined Y-axis slew ring & gear teeth
    const slewProfile = [
        [0, 0], [L.rSlew * 1.04, 0], [L.rSlew * 1.04, 0.04 * S],
        [L.rSlew * 0.94, 0.05 * S], [L.rSlew * 0.94, L.slewH], [0, L.slewH]
    ];
    const slewRingGeo = makeLatheProfile(slewProfile, 24);
    const slewRing = markNamedPart(makeMesh('turret_slew_ring', slewRingGeo, matSlew));
    slewRing.position.set(0, L.pedestalTopY - 0.01 * S, 0);
    animGroup.add(slewRing);
    slewRingGeo.dispose();

    const slewGearGeo = makeBeveledExtrude(makeCogPoints(20, L.rSlew * 1.02, L.rSlew * 0.93, 0.45), 0.07 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 });
    const slewGear = makeMesh('turret_slew_gear', slewGearGeo, matBrass);
    slewGear.position.set(0, L.pedestalTopY + 0.075 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    // --- 2. TURRET YAW ASSEMBLY (360-DEG ROTATING HEAD) ---
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rSlew * 0.96, -0.02 * S], [L.rSlew * 0.98, L.deckH * 0.5],
        [L.rSlew * 0.90, L.deckH], [0, L.deckH]
    ], 24);
    const deckMesh = markNamedPart(makeMesh('turret_yaw_deck', deckGeo, matTrim));
    turretYawPivot.add(deckMesh);
    deckGeo.dispose();

    // Rear armored bustle & counterweight housing
    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bustleW, L.bustleH, L.bustleD, 0.06 * S, 2, smooth, 0.92));
    const bustleMesh = markNamedPart(makeMesh('turret_bustle_housing', bustleGeo, matArmor));
    bustleMesh.position.set(0, L.deckH + L.bustleH * 0.5 - 0.02 * S, L.bustleZ);
    turretYawPivot.add(bustleMesh);
    bustleGeo.dispose();

    mountSurfaceDecal('turret_roof_marking', bustleMesh, matRoofDecal, [0.76 * S, 0.76 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    // Top bustle armor rib & rear status beacon
    const bustleCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bustleW * 0.84, 0.09 * S, 0.28 * S, 0.025 * S, 2, smooth));
    const bustleCap = makeMesh('turret_bustle_vent_cap', bustleCapGeo, matTrim);
    bustleCap.position.set(0, L.bustleTopY + 0.02 * S, L.bustleZ - 0.36 * S);
    turretYawPivot.add(bustleCap);
    bustleCapGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.1, 0.05 * S], [0, 0.05 * S]], 12);
    const beaconBase = makeMesh('turret_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(0.36 * S, L.bustleTopY - 0.01 * S, L.bustleZ - 0.36 * S);
    const beaconDome = markNamedPart(makeMesh('turret_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matEnergy, false));
    beaconDome.position.set(0.36 * S, L.bustleTopY + 0.075 * S, L.bustleZ - 0.36 * S);
    turretYawPivot.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // Standard Energy Core Node (rear capacitor reactor bay — hero back_34 detail)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, L.bustleCoreY, L.bustleCoreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rCore * 0.85, -0.22 * S], [L.rCore, -0.14 * S],
        [L.rCore, 0.14 * S], [L.rCore * 0.85, 0.22 * S], [0, 0.22 * S]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('turret_capacitor_core', coreGeo, matEnergy, false)));
    coreGeo.dispose();

    const coreCageRingGeo = new THREE.TorusGeometry(L.rCore + 0.032 * S, 0.022 * S, 8, 16);
    coreCageRingGeo.rotateX(Math.PI * 0.5);
    for (const dy of [-0.15 * S, 0.15 * S]) {
        const ring = makeMesh(`turret_core_ring_${dy > 0 ? 'top' : 'bot'}`, coreCageRingGeo, matBrass);
        ring.position.set(0, L.bustleCoreY + dy, L.bustleCoreZ);
        turretYawPivot.add(ring);
    }
    coreCageRingGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(`turret_core_guard_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.rCore + 0.03 * S), L.bustleCoreY - 0.22 * S, L.bustleCoreZ - 0.06 * S],
            [sx * (L.rCore + 0.03 * S), L.bustleCoreY + 0.22 * S, L.bustleCoreZ - 0.06 * S],
            0.026 * S, matTrim, { parent: turretYawPivot, embed: 0.02 * S });
    }

    // Twin U-shaped trunnion cheek plates carrying barrel_pitch_pivot clear above turntable deck
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.36 * S, 0], [0.42 * S, 0], [0.30 * S, L.trunnionLocalY + 0.16 * S],
        [-0.14 * S, L.trunnionLocalY + 0.18 * S], [-0.36 * S, L.trunnionLocalY * 0.72]
    ], 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.06 * S], [0.11 * S, 0.09 * S], [0, 0.09 * S]], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${tag}`, cheekGeo, matArmor));
        cheek.position.set(sgn * L.cradleHalfW, L.deckH - 0.02 * S, L.trunnionLocalZ);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`turret_trunnion_cap_${tag}`, trunnionCapGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cradleHalfW + 0.06 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();

    // Hero Asymmetry 1 (Left +X): Side capacitor drum + curved high-voltage feed cable
    const drumGeo = makeLatheProfile([
        [0, -0.26 * S], [L.rDrum * 0.9, -0.26 * S], [L.rDrum, -0.20 * S],
        [L.rDrum, 0.20 * S], [L.rDrum * 0.9, 0.26 * S], [0, 0.26 * S]
    ], 16);
    drumGeo.rotateX(Math.PI * 0.5);
    const capDrum = markNamedPart(makeMesh('turret_capacitor_drum_l', drumGeo, matTrim));
    capDrum.position.set(L.bustleW * 0.5 + 0.18 * S, L.deckH + 0.34 * S, L.bustleZ + 0.04 * S);
    turretYawPivot.add(capDrum);
    drumGeo.dispose();

    const cablePts = [
        [L.bustleW * 0.5 + 0.18 * S, L.deckH + 0.34 * S, L.bustleZ + 0.28 * S],
        [L.bustleW * 0.5 + 0.22 * S, L.deckH + 0.44 * S, -0.06 * S],
        [L.cradleHalfW + 0.02 * S, L.trunnionLocalY - 0.06 * S, L.trunnionLocalZ]
    ];
    const cableGeo = makeTaperedTube(cablePts, [0.055 * S, 0.048 * S, 0.045 * S], 12, 8);
    turretYawPivot.add(makeMesh('turret_hv_feed_cable', cableGeo, matBrass));
    cableGeo.dispose();

    // Hero Asymmetry 2 (Optional): Angled ballistic side shields + right-side target-acquisition radar pod
    if (L.hasSideShieldsAndRadar) {
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.44 * S, -0.28 * S], [0.56 * S, -0.22 * S], [0.40 * S, 0.32 * S], [-0.34 * S, 0.36 * S]
        ], 0.075 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const shield = markNamedPart(makeMesh(`turret_ballistic_shield_${tag}`, shieldGeo, matArmor));
            shield.position.set(sgn * (L.cradleHalfW + 0.22 * S), L.trunnionLocalY + 0.06 * S, L.trunnionLocalZ + 0.22 * S);
            shield.rotation.y = sgn * 0.14;
            turretYawPivot.add(shield);

            makeStrutBetween(`turret_shield_strut_${tag}`,
                [sgn * (L.cradleHalfW + 0.04 * S), L.trunnionLocalY - 0.08 * S, L.trunnionLocalZ + 0.16 * S],
                [sgn * (L.cradleHalfW + 0.20 * S), L.trunnionLocalY - 0.04 * S, L.trunnionLocalZ + 0.20 * S],
                0.036 * S, matSteel, { parent: turretYawPivot, embed: 0.02 * S });
        }
        shieldGeo.dispose();

        const radarArmStart = [-L.bustleW * 0.44, L.bustleTopY - 0.06 * S, L.bustleZ + 0.16 * S];
        const radarPodPos = [-L.bustleW * 0.56, L.bustleTopY + 0.26 * S, L.bustleZ + 0.20 * S];
        makeStrutBetween('turret_radar_mast', radarArmStart, radarPodPos, 0.048 * S, matSteel, { parent: turretYawPivot, embed: 0.03 * S });

        const radarHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.34 * S, 0.44 * S, 0.04 * S, 2, smooth));
        const radarPod = markNamedPart(makeMesh('turret_sensor_pod_r', radarHousingGeo, matTrim));
        radarPod.position.set(radarPodPos[0], radarPodPos[1], radarPodPos[2]);
        turretYawPivot.add(radarPod);
        radarHousingGeo.dispose();

        const lensGeo = makeRoundedBox(0.24 * S, 0.18 * S, 0.06 * S, 0.015 * S, 1, 2.5);
        const lensMesh = makeMesh('turret_sensor_lens', lensGeo, matGlass, false);
        lensMesh.position.set(radarPodPos[0], radarPodPos[1], radarPodPos[2] + 0.21 * S);
        const scanBar = makeMesh('turret_sensor_glow', makeRoundedBox(0.18 * S, 0.05 * S, 0.04 * S, 0.01 * S, 1, 2.5), matEnergy, false);
        scanBar.position.set(radarPodPos[0], radarPodPos[1], radarPodPos[2] + 0.18 * S);
        turretYawPivot.add(lensMesh, scanBar);
        lensGeo.dispose();

        for (const [ai, dz, h] of [[1, -0.06 * S, 0.52 * S], [2, -0.15 * S, 0.34 * S]]) {
            makeStrutBetween(`turret_comms_whip_${ai}`,
                [radarPodPos[0] - 0.08 * S, radarPodPos[1] + 0.14 * S, radarPodPos[2] + dz],
                [radarPodPos[0] - 0.10 * S, radarPodPos[1] + 0.14 * S + h, radarPodPos[2] + dz - 0.06 * S],
                [0.018 * S, 0.008 * S], matSteel, { parent: turretYawPivot, embed: 0.02 * S });
        }
    }

    // --- 3. ELEVATING GUN CRADLE (barrel_pitch_pivot) ---
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));

    const breechGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.breechW, L.breechH, L.breechD, 0.045 * S, 2, smooth));
    const breechMesh = markNamedPart(makeMesh('railgun_breech_block', breechGeo, matArmor));
    breechMesh.position.set(0, 0.02 * S, 0.02 * S);
    barrelPitchPivot.add(breechMesh);
    breechGeo.dispose();

    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.08 * S, 0.72 * S, 0.016 * S, 1, 2.5));
    const topRail = makeMesh('railgun_top_optic_rail', topRailGeo, matTrim);
    topRail.position.set(0, L.breechH * 0.5 + 0.04 * S, 0.06 * S);
    barrelPitchPivot.add(topRail);
    topRailGeo.dispose();

    const louverGeo = makeRoundedBox(0.05 * S, 0.24 * S, 0.08 * S, 0.01 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        for (let k = 0; k < 3; k++) {
            const lv = makeMesh(`railgun_breech_louver_${sgn > 0 ? 'l' : 'r'}_${k + 1}`, louverGeo, matBrass);
            lv.position.set(sgn * (L.breechW * 0.5 + 0.01 * S), 0.04 * S, -0.18 * S + k * 0.16 * S);
            barrelPitchPivot.add(lv);
        }
    }
    louverGeo.dispose();

    // Dual coupled hydraulic elevation actuators (look_at_pair)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `elev_piston_${tag}`,
            turretYawPivot, [sgn * 0.24 * S, L.deckH + 0.06 * S, L.trunnionLocalZ + 0.44 * S],
            barrelPitchPivot, [sgn * 0.24 * S, -L.breechH * 0.42, 0.34 * S],
            [0.048 * S, 0.028 * S],
            { cylinder: matTrim, rod: matSteel },
            { embed: 0.02 * S, maxStrokeRatio: 0.85 }
        );
    }

    // --- 4. RECOILING TWIN-RAIL ACCELERATOR (recoil_pivot) ---
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, L.recoilBaseZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, -1]
    }));

    // Twin parallel upper & lower electromagnetic rails
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.barrelLen, 0.022 * S, 2, smooth));
    for (const sgnY of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`railgun_beam_${sgnY > 0 ? 'top' : 'bot'}`, railGeo, matSteel));
        rail.position.set(0, sgnY * L.railGapY, L.barrelLen * 0.5);
        recoilPivot.add(rail);
    }
    railGeo.dispose();

    // Central recessed plasma accelerator conduit between rails
    const coreRailGeo = makeRoundedBox(0.08 * S, 0.08 * S, L.barrelLen - 0.10 * S, 0.015 * S, 1, 2.5);
    const coreRail = markNamedPart(makeMesh('railgun_plasma_channel', coreRailGeo, matEnergy, false));
    coreRail.position.set(0, 0, L.barrelLen * 0.5 - 0.02 * S);
    recoilPivot.add(coreRail);
    coreRailGeo.dispose();

    // Side structural spine bridges connecting breech to muzzle along rails
    const spineGeo = makeRoundedBox(0.055 * S, L.railGapY * 2 + 0.06 * S, L.barrelLen * 0.72, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const spine = makeMesh(`railgun_side_spine_${sgn > 0 ? 'l' : 'r'}`, spineGeo, matTrim);
        spine.position.set(sgn * (L.railW * 0.5 + 0.015 * S), 0, L.barrelLen * 0.36);
        recoilPivot.add(spine);
    }
    spineGeo.dispose();

    // Electromagnetic accelerator coil collars (parametric coilCount 3..6)
    const coilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.18 * S, L.railGapY * 2 + L.railH + 0.14 * S, 0.14 * S, 0.028 * S, 2, smooth));
    const coilBandGeo = makeRoundedBox(L.railW + 0.21 * S, 0.05 * S, 0.06 * S, 0.01 * S, 1, 2.6);
    const coilStartZ = 0.24 * S;
    const coilEndZ = L.barrelLen - 0.32 * S;
    for (let c = 0; c < L.coilCount; c++) {
        const t = L.coilCount > 1 ? c / (L.coilCount - 1) : 0.5;
        const cz = coilStartZ + t * (coilEndZ - coilStartZ);
        const coil = markNamedPart(makeMesh(`railgun_accel_coil_${c + 1}`, coilGeo, matTrim));
        coil.position.set(0, 0, cz);
        const band = makeMesh(`railgun_coil_brass_${c + 1}`, coilBandGeo, matBrass);
        band.position.set(0, 0, cz);
        recoilPivot.add(coil, band);
    }
    coilGeo.dispose();
    coilBandGeo.dispose();

    // Heavy chamfered magnetic flux muzzle brake
    const muzzleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.16 * S, L.railGapY * 2 + L.railH + 0.12 * S, 0.26 * S, 0.03 * S, 2, smooth));
    const muzzleBrake = markNamedPart(makeMesh('railgun_muzzle_brake', muzzleGeo, matArmor));
    muzzleBrake.position.set(0, 0, L.barrelLen - 0.06 * S);
    recoilPivot.add(muzzleBrake);
    muzzleGeo.dispose();

    const muzzleTipGeo = makeRoundedBox(L.railW + 0.08 * S, L.railGapY * 2 + L.railH + 0.04 * S, 0.06 * S, 0.014 * S, 1, 2.5);
    const muzzleTip = makeMesh('railgun_muzzle_crown', muzzleTipGeo, matBrass);
    muzzleTip.position.set(0, 0, L.barrelLen + 0.05 * S);
    recoilPivot.add(muzzleTip);
    muzzleTipGeo.dispose();

    // --- 5. SOCKETS & ANALYTICAL COLLIDERS ---
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.09 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', turretYawPivot, [0, L.bustleTopY + 0.02 * S, L.bustleZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [-(L.shaftW * 0.5 + 0.16 * S), L.plinthH + 0.34 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, shaftMesh, slewRing], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deckMesh, bustleMesh], { name: 'col_turret_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([breechMesh, recoilPivot], { name: 'col_turret_barrel', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}