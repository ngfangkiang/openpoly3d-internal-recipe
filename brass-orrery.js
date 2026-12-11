// Asset: brass_orrery | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Concentric brass planetary orrery with exposed clockwork gear train, ecliptic dial, and optional armillary cradle.

export const meta = {
    id: 'brass_orrery',
    name: 'Brass Orrery',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['orrery', 'brass', 'steampunk', 'astronomy', 'clockwork', 'machinery', 'planetarium'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'oxidized_copper', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        planetCount: { type: 'number', group: 'proportion', default: 5, min: 3, max: 6, step: 1 },
        teethCount: { type: 'number', group: 'proportion', default: 14, min: 10, max: 18, step: 2 },
        hasArmillaryRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Brass Orrery', values: { colorway: 'royal_brass', accentColor: '', planetCount: 5, teethCount: 14, hasArmillaryRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Planet Table Unit', values: { colorway: 'oxidized_copper', accentColor: '', planetCount: 3, teethCount: 10, hasArmillaryRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 6-Planet Observatory', values: { colorway: 'obsidian_gold', accentColor: '', planetCount: 6, teethCount: 18, hasArmillaryRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Illuminated Solar Core', values: { colorway: 'royal_brass', accentColor: '#FF9E2C', planetCount: 5, teethCount: 16, hasArmillaryRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Obsidian Clockwork', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', planetCount: 4, teethCount: 12, hasArmillaryRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['clockwork_astrolabe_stand', 'brass_observatory_telescope', 'steam_chronometer_console', 'aether_compass_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_brass', 'oxidized_copper', 'obsidian_gold'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const planetCount = clampInt(options.planetCount, 3, 6, 5);
    const teethCount = clampInt(options.teethCount, 10, 18, 14);
    const hasArmillaryRing = options.hasArmillaryRing !== undefined ? Boolean(options.hasArmillaryRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, planetCount, teethCount, hasArmillaryRing, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_brass: {
            brass: '#D4A24C', copper: '#B86B43', iron: '#363C45', wood: '#5A3620', stone: '#2B3038',
            planetA: '#D9A760', planetB: '#2F6FD6', planetC: '#C25B43', sun: '#FF9E2C'
        },
        oxidized_copper: {
            brass: '#C99654', copper: '#4A8E7E', iron: '#333C42', wood: '#4D3322', stone: '#272E33',
            planetA: '#C7A97C', planetB: '#3B8C7A', planetC: '#B86245', sun: '#FFAA3B'
        },
        obsidian_gold: {
            brass: '#E0B85A', copper: '#8F6A3B', iron: '#232730', wood: '#3A281E', stone: '#1D2028',
            planetA: '#C8A86B', planetB: '#2E5B9A', planetC: '#A8483E', sun: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_brass;
    const glowHex = resolveHex(accentColor, pal.sun);

    const L = strictLayout({
        S,
        planetCount,
        teethCount,
        hasArmillaryRing,
        footH: 0.055 * S,
        plinthY: 0.05 * S,
        plinthH: 0.12 * S,
        rPlinth: 0.50 * S,
        drumBotY: 0.16 * S,
        drumTopY: 0.44 * S,
        rDrum: 0.42 * S,
        portY: 0.30 * S,
        portX: 0.54 * S,
        gearDeckY: 0.50 * S,
        rMasterGear: 0.24 * S,
        rIdlerGear: 0.11 * S,
        idlerX: -0.25 * S,
        idlerZ: 0.22 * S,
        innerArmY: 0.62 * S,
        outerArmY: 0.72 * S,
        sunY: 0.94 * S,
        rSun: 0.105 * S,
        rArmillary: 0.68 * S
    });

    const matStone = makeMat('mat_orrery_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.04 });
    const matWood = makeMat('mat_orrery_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matIron = makeMat('mat_orrery_iron', 'metal_hardware', { color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_orrery_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matGearY = makeMat('mat_orrery_gear_y', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matGearX = makeMat('mat_orrery_gear_x', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matCopper = makeMat('mat_orrery_copper', 'secondary_trim', { color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matPlanetA = makeMat('mat_orrery_planet_a', 'primary_surface', { color: pal.planetA, roughness: 0.36, metalness: 0.10, aoAxis: 'radial_y' });
    const matPlanetB = makeMat('mat_orrery_planet_b', 'cloth_accent', { color: pal.planetB, roughness: 0.32, metalness: 0.08, aoAxis: 'radial_y' });
    const matPlanetC = makeMat('mat_orrery_planet_c', 'secondary_trim', { color: pal.planetC, roughness: 0.38, metalness: 0.12, aoAxis: 'radial_y' });
    const matSun = makeMat('mat_orrery_sun', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_orrery_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
        const g = rHex(applied.accentColor, p.sun);
        if (matByName.mat_orrery_stone) matByName.mat_orrery_stone.color.set(p.stone);
        if (matByName.mat_orrery_wood) matByName.mat_orrery_wood.color.set(p.wood);
        if (matByName.mat_orrery_iron) matByName.mat_orrery_iron.color.set(p.iron);
        if (matByName.mat_orrery_brass) matByName.mat_orrery_brass.color.set(p.brass);
        if (matByName.mat_orrery_gear_y) matByName.mat_orrery_gear_y.color.set(p.brass);
        if (matByName.mat_orrery_gear_x) matByName.mat_orrery_gear_x.color.set(p.brass);
        if (matByName.mat_orrery_copper) matByName.mat_orrery_copper.color.set(p.copper);
        if (matByName.mat_orrery_planet_a) matByName.mat_orrery_planet_a.color.set(p.planetA);
        if (matByName.mat_orrery_planet_b) matByName.mat_orrery_planet_b.color.set(p.planetB);
        if (matByName.mat_orrery_planet_c) matByName.mat_orrery_planet_c.color.set(p.planetC);
        if (matByName.mat_orrery_sun) {
            matByName.mat_orrery_sun.color.set(g);
            setDayEmissive(matByName.mat_orrery_sun, g, 0.42);
            setNightEmissive(matByName.mat_orrery_sun, g, 1.65);
        }
    });

    const baseGroup = makeGroup('orrery_pedestal_group');
    animGroup.add(baseGroup);

    const footGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.10 * S, 0.022 * S], [0.072 * S, 0.045 * S], [0.065 * S, 0.068 * S], [0, 0.068 * S]
    ], lodSeg(12, 8));
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
        const foot = makeMesh(`orrery_foot_${i + 1}`, footGeo, matStone);
        foot.position.set(Math.cos(ang) * 0.42 * S, 0, Math.sin(ang) * 0.42 * S);
        baseGroup.add(foot);
    }
    footGeo.dispose();

    const plinthGeo = makeLatheProfile([
        [0, L.plinthY],
        [L.rPlinth, L.plinthY],
        [L.rPlinth, L.plinthY + 0.045 * S],
        [L.rPlinth - 0.025 * S, L.plinthY + 0.065 * S],
        [L.rPlinth - 0.035 * S, L.plinthY + L.plinthH],
        [0, L.plinthY + L.plinthH]
    ], lodSeg(24, 14));
    const plinthMesh = markNamedPart(makeMesh('orrery_mahogany_plinth', plinthGeo, matWood));
    baseGroup.add(plinthMesh);
    plinthGeo.dispose();

    const drumGeo = makeLatheProfile([
        [0, L.drumBotY],
        [L.rDrum + 0.03 * S, L.drumBotY],
        [L.rDrum + 0.03 * S, L.drumBotY + 0.03 * S],
        [L.rDrum, L.drumBotY + 0.05 * S],
        [L.rDrum, L.drumTopY - 0.04 * S],
        [L.rDrum + 0.024 * S, L.drumTopY - 0.022 * S],
        [L.rDrum + 0.024 * S, L.drumTopY],
        [0, L.drumTopY]
    ], lodSeg(24, 14));
    const drumMesh = markNamedPart(makeMesh('orrery_clockwork_drum', drumGeo, matIron));
    baseGroup.add(drumMesh);
    drumGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rDrum + 0.012 * S, 0.016 * S, 8, lodSeg(24, 14));
    bandGeo.rotateX(Math.PI * 0.5);
    const bandBot = makeMesh('orrery_brass_band_lower', bandGeo, matBrass);
    bandBot.position.y = L.drumBotY + 0.065 * S;
    const bandTop = makeMesh('orrery_brass_band_upper', bandGeo, matBrass);
    bandTop.position.y = L.drumTopY - 0.055 * S;
    baseGroup.add(bandBot, bandTop);
    bandGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI * 2) / 6 + Math.PI / 6;
        const stud = makeMesh(`orrery_drum_rivet_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(ang) * (L.rDrum + 0.006 * S), L.portY, Math.sin(ang) * (L.rDrum + 0.006 * S));
        baseGroup.add(stud);
    }
    studGeo.dispose();

    const matZodiacDial = makeCanvasDecal('mat_orrery_zodiac_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.48;
        ctx2d.fillStyle = '#1E232B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#9E7C44';
        ctx2d.lineWidth = 2;
        for (let t = 0; t < 24; t++) {
            const a = (t * Math.PI * 2) / 24;
            const rIn = t % 2 === 0 ? r * 0.72 : r * 0.82;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
            ctx2d.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92);
            ctx2d.stroke();
        }
        const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
        ctx2d.fillStyle = '#F2D28B';
        ctx2d.font = 'bold 26px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        for (let i = 0; i < 12; i++) {
            const a = (i * Math.PI * 2) / 12 - Math.PI * 0.5;
            ctx2d.fillText(romans[i], cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82, 46);
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });
    const dialDiam = (L.rDrum * 2) * 0.88;
    mountSurfaceDecal('orrery_ecliptic_dial', drumMesh, matZodiacDial, [dialDiam, dialDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    const gaugeHubGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.082 * S, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(16, 10));
    gaugeHubGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('orrery_chronometer_housing', gaugeHubGeo, matBrass));
    gaugeHousing.position.set(0, L.portY, L.rDrum - 0.012 * S);
    baseGroup.add(gaugeHousing);
    gaugeHubGeo.dispose();

    const matGauge = makeCanvasDecal('mat_orrery_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#363C45';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#363C45';
        ctx2d.font = 'bold 24px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SIDEREAL', cx, cy + 44, 150);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + 56, cy - 48);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('orrery_chronometer_face', gaugeHousing, matGauge, [0.145 * S, 0.145 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    const rearPlate = markNamedPart(makeMesh('orrery_rear_inspection_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.036 * S, 0.008 * S, 2, 2.5)), matBrass));
    rearPlate.position.set(0, L.portY, -(L.rDrum - 0.004 * S));
    baseGroup.add(rearPlate);

    const rearPipeGeo = makeTaperedTube([
        [-0.14 * S, L.drumBotY + 0.07 * S, -(L.rDrum - 0.015 * S)],
        [-0.22 * S, L.portY, -(L.rDrum + 0.045 * S)],
        [-0.14 * S, L.drumTopY - 0.05 * S, -(L.rDrum - 0.015 * S)]
    ], [0.018 * S, 0.018 * S, 0.018 * S], 12, 8);
    baseGroup.add(makeMesh('orrery_rear_conduit', rearPipeGeo, matCopper));
    rearPipeGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.088 * S, 0.028 * S], [0.064 * S, 0.028 * S],
        [0.064 * S, 0.115 * S], [0.082 * S, 0.115 * S], [0.082 * S, 0.145 * S], [0, 0.145 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`orrery_drive_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rDrum - 0.022 * S), L.portY, 0);
        baseGroup.add(port);
    }
    flangeGeo.dispose();

    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [0.36 * S, L.portY, 0.25 * S], {
        role: 'hand_crank', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bevelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.068 * S, 0.052 * S, 0.45), 0.028 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }));
    crankPivot.add(makeMesh('orrery_crank_gear', bevelGeo, matGearX));
    bevelGeo.dispose();
    const crankShaftGeo = makeLatheProfile([[0, -0.05 * S], [0.018 * S, -0.05 * S], [0.018 * S, 0.075 * S], [0, 0.075 * S]], 10);
    crankShaftGeo.rotateZ(-Math.PI * 0.5);
    crankPivot.add(makeMesh('orrery_crank_shaft', crankShaftGeo, matGearX));
    crankShaftGeo.dispose();
    const crankArm = makeMesh('orrery_crank_arm', makeRoundedBox(0.022 * S, 0.11 * S, 0.028 * S, 0.006 * S, 1, 2.5), matGearX);
    crankArm.position.set(0.072 * S, 0.045 * S, 0);
    crankPivot.add(crankArm);
    const crankHandleGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.024 * S, 0.032 * S], [0.020 * S, 0.078 * S], [0, 0.082 * S]], 10);
    crankHandleGeo.rotateZ(-Math.PI * 0.5);
    const crankHandle = makeMesh('orrery_crank_handle', crankHandleGeo, matWood);
    crankHandle.position.set(0.078 * S, 0.092 * S, 0);
    crankPivot.add(crankHandle);
    crankHandleGeo.dispose();

    const spindleGeo = makeLatheProfile([
        [0, L.drumTopY - 0.02 * S],
        [0.068 * S, L.drumTopY - 0.02 * S],
        [0.062 * S, L.gearDeckY + 0.04 * S],
        [0.046 * S, L.innerArmY + 0.04 * S],
        [0.036 * S, L.outerArmY + 0.04 * S],
        [0.026 * S, L.sunY - L.rSun + 0.015 * S],
        [0, L.sunY - L.rSun + 0.015 * S]
    ], lodSeg(16, 10));
    animGroup.add(markNamedPart(makeMesh('orrery_central_spindle', spindleGeo, matBrass)));
    spindleGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gearDeckY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const masterCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(teethCount, L.rMasterGear, L.rMasterGear * 0.82, 0.46), 0.038 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }));
    masterCogGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('orrery_master_gear', masterCogGeo, matGearY)));
    masterCogGeo.dispose();
    const masterHubGeo = makeLatheProfile([[0, -0.028 * S], [0.088 * S, -0.028 * S], [0.088 * S, 0.032 * S], [0, 0.032 * S]], 14);
    gearPivot.add(makeMesh('orrery_master_hub', masterHubGeo, matCopper));
    masterHubGeo.dispose();

    const idlerPostGeo = makeLatheProfile([[0, L.drumTopY - 0.015 * S], [0.032 * S, L.drumTopY - 0.015 * S], [0.022 * S, L.gearDeckY + 0.04 * S], [0, L.gearDeckY + 0.04 * S]], 10);
    const idlerPost = makeMesh('orrery_idler_post', idlerPostGeo, matIron);
    idlerPost.position.set(L.idlerX, 0, L.idlerZ);
    baseGroup.add(idlerPost);
    idlerPostGeo.dispose();

    const idlerPivot = markNamedPart(mountPivotAtLocal('gear_idler_pivot', animGroup, [L.idlerX, L.gearDeckY, L.idlerZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const idlerCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(Math.max(8, Math.round(teethCount * 0.6)), L.rIdlerGear, L.rIdlerGear * 0.78, 0.45), 0.036 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
    idlerCogGeo.rotateX(Math.PI * 0.5);
    idlerPivot.add(makeMesh('orrery_idler_gear', idlerCogGeo, matGearY));
    idlerCogGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.innerArmY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerCollarGeo = makeLatheProfile([[0, -0.026 * S], [0.068 * S, -0.026 * S], [0.068 * S, 0.026 * S], [0, 0.026 * S]], 14);
    rotorPivot.add(makeMesh('orrery_inner_collar', innerCollarGeo, matGearY));
    innerCollarGeo.dispose();
    const innerRingGeo = new THREE.TorusGeometry(0.24 * S, 0.009 * S, 8, lodSeg(24, 14));
    innerRingGeo.rotateX(Math.PI * 0.5);
    const innerRing = makeMesh('orrery_inner_track_ring', innerRingGeo, matGearY);
    innerRing.position.y = -0.015 * S;
    rotorPivot.add(innerRing);
    innerRingGeo.dispose();
    for (let s = 0; s < 3; s++) {
        const ang = (s * Math.PI * 2) / 3;
        makeStrutBetween(
            `orrery_inner_spoke_${s + 1}`,
            [Math.cos(ang) * 0.055 * S, -0.008 * S, Math.sin(ang) * 0.055 * S],
            [Math.cos(ang) * 0.24 * S, -0.015 * S, Math.sin(ang) * 0.24 * S],
            [0.009 * S, 0.008 * S], matGearY, { embed: 0.01 * S, radialSeg: 8, parent: rotorPivot }
        );
    }

    const outerPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.outerArmY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 7, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerCollarGeo = makeLatheProfile([[0, -0.024 * S], [0.056 * S, -0.024 * S], [0.056 * S, 0.024 * S], [0, 0.024 * S]], 14);
    outerPivot.add(makeMesh('orrery_outer_collar', outerCollarGeo, matCopper));
    outerCollarGeo.dispose();
    const outerTrackGeo = new THREE.TorusGeometry(0.45 * S, 0.011 * S, 8, lodSeg(28, 16));
    outerTrackGeo.rotateX(Math.PI * 0.5);
    const outerTrack = makeMesh('orrery_outer_track_ring', outerTrackGeo, matGearY);
    outerTrack.position.y = -0.018 * S;
    outerPivot.add(outerTrack);
    outerTrackGeo.dispose();
    for (let s = 0; s < 4; s++) {
        const ang = (s * Math.PI * 2) / 4 + Math.PI * 0.25;
        makeStrutBetween(
            `orrery_outer_spoke_${s + 1}`,
            [Math.cos(ang) * 0.045 * S, -0.008 * S, Math.sin(ang) * 0.045 * S],
            [Math.cos(ang) * 0.45 * S, -0.018 * S, Math.sin(ang) * 0.45 * S],
            [0.010 * S, 0.008 * S], matGearY, { embed: 0.01 * S, radialSeg: 8, parent: outerPivot }
        );
    }

    const PLANETS = [
        { name: 'mercury', orbit: 0.165 * S, r: 0.030 * S, ang: 0.45, dy: 0.24 * S, mat: matCopper, host: rotorPivot, hostY: L.innerArmY },
        { name: 'venus', orbit: 0.235 * S, r: 0.042 * S, ang: 2.55, dy: 0.27 * S, mat: matPlanetA, host: rotorPivot, hostY: L.innerArmY },
        { name: 'terra', orbit: 0.315 * S, r: 0.048 * S, ang: 4.65, dy: 0.30 * S, mat: matPlanetB, host: rotorPivot, hostY: L.innerArmY, hasMoon: true },
        { name: 'mars', orbit: 0.395 * S, r: 0.038 * S, ang: 1.15, dy: 0.18 * S, mat: matPlanetC, host: outerPivot, hostY: L.outerArmY },
        { name: 'saturn', orbit: 0.485 * S, r: 0.058 * S, ang: 3.35, dy: 0.22 * S, mat: matPlanetA, host: outerPivot, hostY: L.outerArmY, hasRings: true },
        { name: 'neptune', orbit: 0.565 * S, r: 0.048 * S, ang: 5.35, dy: 0.20 * S, mat: matPlanetB, host: outerPivot, hostY: L.outerArmY }
    ];

    for (let i = 0; i < planetCount; i++) {
        const pl = PLANETS[i];
        const cx = Math.cos(pl.ang);
        const cz = Math.sin(pl.ang);
        const px = cx * pl.orbit;
        const pz = cz * pl.orbit;
        const py = pl.dy;

        const armGeo = makeTaperedTube([
            [cx * 0.042 * S, 0, cz * 0.042 * S],
            [cx * (pl.orbit * 0.62), 0.015 * S, cz * (pl.orbit * 0.62)],
            [px, py * 0.42, pz],
            [px, py - pl.r * 0.75, pz]
        ], [0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S], 12, 8);
        pl.host.add(makeMesh(`orrery_arm_${pl.name}`, armGeo, matGearY));
        armGeo.dispose();

        const planetGeo = new THREE.SphereGeometry(pl.r, lodSeg(14, 10), lodSeg(10, 8));
        const planetMesh = markNamedPart(makeMesh(`orrery_planet_${pl.name}`, planetGeo, pl.mat));
        planetMesh.position.set(px, py, pz);
        pl.host.add(planetMesh);
        planetGeo.dispose();

        if (pl.hasMoon) {
            const mx = px + cx * 0.075 * S;
            const mz = pz + cz * 0.075 * S;
            makeStrutBetween(
                'orrery_terra_moon_arm',
                [px, py - pl.r * 0.9, pz],
                [mx, py + 0.025 * S, mz],
                [0.005 * S, 0.004 * S], matGearY, { embed: 0.006 * S, radialSeg: 6, parent: pl.host }
            );
            const moonGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
            const moonMesh = makeMesh('orrery_terra_moon', moonGeo, matGearY);
            moonMesh.position.set(mx, py + 0.028 * S, mz);
            pl.host.add(moonMesh);
            moonGeo.dispose();
        }

        if (pl.hasRings) {
            const satRingGeo = new THREE.TorusGeometry(pl.r * 1.65, 0.011 * S, 6, lodSeg(20, 12));
            satRingGeo.scale(1, 1, 0.28);
            const satRing = makeMesh('orrery_saturn_ring', satRingGeo, matGearY);
            satRing.position.set(px, py, pz);
            satRing.rotation.set(Math.PI * 0.42, 0, 0.25);
            pl.host.add(satRing);
            satRingGeo.dispose();
        }
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.sunY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const calyxGeo = makeLatheProfile([
        [0, -L.rSun - 0.025 * S], [0.042 * S, -L.rSun - 0.025 * S], [0.075 * S, -L.rSun + 0.025 * S], [0.058 * S, -L.rSun + 0.032 * S], [0, -L.rSun + 0.01 * S]
    ], lodSeg(14, 10));
    corePivot.add(makeMesh('orrery_sun_calyx', calyxGeo, matGearY));
    calyxGeo.dispose();
    const sunGeo = new THREE.SphereGeometry(L.rSun, lodSeg(18, 12), lodSeg(12, 8));
    corePivot.add(markNamedPart(makeMesh('orrery_sun_orb', sunGeo, matSun, false)));
    sunGeo.dispose();
    const sunRingGeo = new THREE.TorusGeometry(L.rSun * 1.32, 0.010 * S, 8, lodSeg(20, 12));
    const sunRing = makeMesh('orrery_sun_equator_ring', sunRingGeo, matGearY);
    sunRing.rotation.set(Math.PI * 0.36, 0.2, 0);
    corePivot.add(sunRing);
    sunRingGeo.dispose();
    const coronaGeo = new THREE.SphereGeometry(L.rSun * 1.18, lodSeg(14, 10), lodSeg(10, 8));
    corePivot.add(makeMesh('orrery_sun_glass_corona', coronaGeo, matGlass, false));
    coronaGeo.dispose();

    if (hasArmillaryRing) {
        const horizonGeo = new THREE.TorusGeometry(L.rArmillary, 0.022 * S, 10, lodSeg(32, 18));
        horizonGeo.rotateX(Math.PI * 0.5);
        const horizonRing = markNamedPart(makeMesh('orrery_armillary_horizon', horizonGeo, matBrass));
        horizonRing.position.y = L.sunY;
        animGroup.add(horizonRing);
        horizonGeo.dispose();

        const meridianGeo = new THREE.TorusGeometry(L.rArmillary, 0.018 * S, 8, lodSeg(32, 18));
        const meridianRing = markNamedPart(makeMesh('orrery_armillary_meridian', meridianGeo, matBrass));
        meridianRing.position.y = L.sunY;
        meridianRing.rotation.y = Math.PI * 0.25;
        animGroup.add(meridianRing);
        meridianGeo.dispose();

        const markerGeo = makeRoundedBox(0.058 * S, 0.042 * S, 0.058 * S, 0.008 * S, 1, 2.5);
        for (let m = 0; m < 4; m++) {
            const ang = (m * Math.PI * 2) / 4;
            const marker = makeMesh(`orrery_cardinal_block_${m + 1}`, markerGeo, matCopper);
            marker.position.set(Math.cos(ang) * L.rArmillary, L.sunY, Math.sin(ang) * L.rArmillary);
            marker.rotation.y = -ang;
            animGroup.add(marker);
        }
        markerGeo.dispose();

        for (let b = 0; b < 3; b++) {
            const ang = (b * Math.PI * 2) / 3 + Math.PI / 6;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const strutGeo = makeTaperedTube([
                [c * (L.rDrum - 0.02 * S), L.drumTopY - 0.01 * S, s * (L.rDrum - 0.02 * S)],
                [c * (L.rArmillary + 0.03 * S), L.drumTopY + 0.16 * S, s * (L.rArmillary + 0.03 * S)],
                [c * L.rArmillary, L.sunY - 0.01 * S, s * L.rArmillary]
            ], [0.022 * S, 0.018 * S, 0.016 * S], 12, 8);
            animGroup.add(makeMesh(`orrery_armillary_bracket_${b + 1}`, strutGeo, matBrass));
            strutGeo.dispose();
        }

        const finialGeo = makeLatheProfile([
            [0, 0], [0.045 * S, 0], [0.048 * S, 0.025 * S], [0.022 * S, 0.055 * S],
            [0.032 * S, 0.088 * S], [0.012 * S, 0.145 * S], [0, 0.185 * S]
        ], lodSeg(12, 8));
        const finial = markNamedPart(makeMesh('orrery_zenith_finial', finialGeo, matBrass));
        finial.position.set(0, L.sunY + L.rArmillary - 0.01 * S, 0);
        animGroup.add(finial);
        finialGeo.dispose();
    }

    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_orrery_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_orrery_envelope', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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