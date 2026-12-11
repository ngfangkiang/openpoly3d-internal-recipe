// Asset: flak_anti_air_turret | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + radar_pivot + telescoping pistons)
// Archetype: nature_structure (defense_turret_rts · vinyl_chibi tactical diorama)

export const meta = {
    id: 'flak_anti_air_turret',
    name: 'Flak Anti-Air Turret',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'recoil_barrel', 'anti_air_defense', 'night_beacon', 'pipe_ports'],
    sceneTags: ['turret', 'flak', 'anti_air', 'tower_defense', 'military', 'artillery', 'rts_base'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_flak', options: ['olive_flak', 'desert_sand', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelConfig: { type: 'select', group: 'structure', default: 'quad', options: ['quad', 'twin'] },
        hasRadarAndShield: { type: 'boolean', group: 'structure', default: true },
        barrelElevationDeg: { type: 'number', group: 'proportion', default: 24, min: 8, max: 42, step: 2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Quad Flak Battery',
            values: { colorway: 'olive_flak', accentColor: '', barrelConfig: 'quad', hasRadarAndShield: true, barrelElevationDeg: 24, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Twin Emplacement',
            values: { colorway: 'arctic_slate', accentColor: '', barrelConfig: 'twin', hasRadarAndShield: false, barrelElevationDeg: 14, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'High-Angle Desert Quad',
            values: { colorway: 'desert_sand', accentColor: '', barrelConfig: 'quad', hasRadarAndShield: true, barrelElevationDeg: 36, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Radar Lock-On',
            values: { colorway: 'olive_flak', accentColor: '#00E5FF', barrelConfig: 'quad', hasRadarAndShield: true, barrelElevationDeg: 28, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Shielded Twin Autocannon',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', barrelConfig: 'twin', hasRadarAndShield: true, barrelElevationDeg: 18, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['radar_tracking_tower', 'sam_missile_battery', 'armored_bunker_gate', 'ammo_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_flak', 'desert_sand', 'arctic_slate'], 'olive_flak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelConfig = pick(options.barrelConfig, ['quad', 'twin'], 'quad');
    const hasRadarAndShield = options.hasRadarAndShield !== undefined ? Boolean(options.hasRadarAndShield) : true;
    const barrelElevationDeg = clamp(options.barrelElevationDeg, 8, 42, 24);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelConfig, hasRadarAndShield, barrelElevationDeg, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_flak: { armor: '#4F6347', armorDark: '#3A4835', concrete: '#787E86', steel: '#3B424B', brass: '#D4A24C', glow: '#FF9E2C' },
        desert_sand: { armor: '#C2A373', armorDark: '#8E734B', concrete: '#8F8476', steel: '#3E4248', brass: '#D49E42', glow: '#FF5B36' },
        arctic_slate: { armor: '#6E7F91', armorDark: '#4D5C6B', concrete: '#8E98A3', steel: '#343B44', brass: '#C8A85A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_flak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.50 * S,
        plinthH: 0.24 * S,
        rPedestalBot: 1.02 * S,
        rPedestalTop: 0.84 * S,
        pedestalH: 0.76 * S,
        slewY: 0.98 * S,
        rSlewOuter: 0.88 * S,
        rSlewInner: 0.78 * S,
        yawY: 1.06 * S,
        rDeck: 0.86 * S,
        deckH: 0.14 * S,
        cheekX: 0.52 * S,
        trunnionRelY: 0.58 * S,
        trunnionRelZ: 0.04 * S,
        breechW: 0.72 * S,
        breechH: 0.44 * S,
        breechD: 0.78 * S,
        barrelLen: (barrelConfig === 'quad' ? 1.66 : 1.84) * S,
        rBarrelBase: (barrelConfig === 'quad' ? 0.068 : 0.088) * S,
        rBarrelTip: (barrelConfig === 'quad' ? 0.046 : 0.062) * S,
        recoilStroke: 0.28 * S,
        muzzleZ: (barrelConfig === 'quad' ? 2.04 : 2.22) * S,
        elevRad: (barrelElevationDeg * Math.PI) / 180
    });

    const matArmor = makeMat('mat_flak_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.48, metalness: 0.26, hdrMetalness: 0.56,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmorDark = makeMat('mat_flak_armor_dark', 'secondary_trim', {
        color: pal.armorDark, roughness: 0.56, metalness: 0.22, hdrMetalness: 0.48,
        microKind: 'panel_lines'
    });
    const matConcrete = makeMat('mat_flak_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_flak_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteelRot = makeMat('mat_flak_steel_rot', 'metal_hardware', {
        color: '#525B66', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_flak_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_flak_rubber', 'secondary_trim', {
        color: '#262A30', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matOptic = makeMat('mat_flak_optic', 'glass_clear', {
        color: '#7FD6F7', roughness: 0.10, metalness: 0.20, transparent: true, opacity: 0.76, depthWrite: false
    });
    const matGlow = makeMat('mat_flak_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_flak_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262B32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.fillRect(0, 0, w, 36);
        ctx2d.fillRect(0, h - 36, w, 36);
        ctx2d.fillStyle = '#1E2228';
        for (let i = -2; i < 10; i++) {
            const x0 = i * 44;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, 0); ctx2d.lineTo(x0 + 22, 0); ctx2d.lineTo(x0 + 6, 36); ctx2d.lineTo(x0 - 16, 36);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x0, h - 36); ctx2d.lineTo(x0 + 22, h - 36); ctx2d.lineTo(x0 + 6, h); ctx2d.lineTo(x0 - 16, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.strokeStyle = '#9BA6B2';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(14, 48, w - 28, h - 96);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AA-04', w * 0.5, h * 0.44, w - 44);
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('FLAK TURRET', w * 0.5, h * 0.64, w - 44);
    }, { width: 256, height: 256, roughness: 0.50, metalness: 0.12 });

    const matUnitDecal = makeCanvasDecal('mat_flak_unit_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6D6B0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.64);
        ctx2d.lineTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.82, h * 0.64);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.30, h * 0.74);
        ctx2d.lineTo(w * 0.5, h * 0.48);
        ctx2d.lineTo(w * 0.70, h * 0.74);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6D6B0';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DEF-09', w * 0.5, h * 0.90, w - 32);
    }, { width: 256, height: 256, roughness: 0.46, metalness: 0.10 });

    const matDialDecal = makeCanvasDecal('mat_flak_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#C8D4E0';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#4B5A6A';
        ctx2d.lineWidth = 4;
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.32, h * 0.5 + Math.sin(a) * h * 0.32);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.28);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_flak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flak_armor) matByName.mat_flak_armor.color.set(p.armor);
        if (matByName.mat_flak_armor_dark) matByName.mat_flak_armor_dark.color.set(p.armorDark);
        if (matByName.mat_flak_concrete) matByName.mat_flak_concrete.color.set(p.concrete);
        if (matByName.mat_flak_brass) matByName.mat_flak_brass.color.set(p.brass);
        if (matByName.mat_flak_glow) {
            matByName.mat_flak_glow.color.set(g);
            setDayEmissive(matByName.mat_flak_glow, g, 0.30);
            setNightEmissive(matByName.mat_flak_glow, g, 1.55);
        }
        if (matByName.mat_flak_dial) {
            setDayEmissive(matByName.mat_flak_dial, g, 0.25);
            setNightEmissive(matByName.mat_flak_dial, g, 1.25);
        }
    });

    // ---- 1. Static Octagonal Emplacement Base & Pedestal (strictly below L.yawY - 0.05 * S) ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.035 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('flak_plinth_base', plinthGeo, matConcrete));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.22 * S, 0.52 * S, 0.03 * S, 2, 2.5));
    const anchorBoltGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.05 * S], [0.04 * S, 0.065 * S], [0, 0.065 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const ox = Math.sin(ang) * 1.26 * S;
        const oz = Math.cos(ang) * 1.26 * S;
        const pad = makeMesh(`flak_outrigger_${i + 1}`, outriggerGeo, matSteel);
        pad.position.set(ox, 0.11 * S, oz);
        pad.rotation.y = ang;
        const bolt = makeMesh(`flak_anchor_bolt_${i + 1}`, anchorBoltGeo, matBrass);
        bolt.position.set(Math.sin(ang) * 1.38 * S, 0.20 * S, Math.cos(ang) * 1.38 * S);
        animGroup.add(pad, bolt);
    }
    outriggerGeo.dispose();
    anchorBoltGeo.dispose();

    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPedestalBot * 1.04, 0],
        [L.rPedestalBot * 1.04, 0.10 * S],
        [L.rPedestalBot, 0.14 * S],
        [L.rPedestalTop, L.pedestalH - 0.10 * S],
        [L.rPedestalTop * 1.09, L.pedestalH - 0.08 * S],
        [L.rPedestalTop * 1.09, L.pedestalH],
        [0, L.pedestalH]
    ], 16));
    const pedestalMesh = markNamedPart(makeMesh('flak_pedestal_shaft', pedGeo, matArmor));
    pedestalMesh.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(pedestalMesh);
    pedGeo.dispose();

    const hatchMesh = markNamedPart(makeMesh('flak_service_hatch', makeRecessedPanel(0.46 * S, 0.38 * S, 0.14 * S, 0.055 * S, 0.055 * S, 0.014 * S), matArmorDark));
    mountOnBounds(hatchMesh, pedestalMesh, '+z', 0.03 * S, [0, -0.02 * S, 0], animGroup);
    mountSurfaceDecal('flak_hazard_decal', hatchMesh, matHazardDecal, [0.33 * S, 0.25 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.055 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(24, L.rSlewOuter, L.rSlewInner, 0.46), 0.10 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewMesh = markNamedPart(makeMesh('flak_slew_ring', slewGeo, matBrass));
    slewMesh.position.set(0, L.slewY, 0);
    animGroup.add(slewMesh);
    slewGeo.dispose();

    // Low-profile asymmetric power transformer & pipe port on left-rear plinth (strictly below yawY)
    const pwrBox = markNamedPart(makeMesh('flak_power_box', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.36 * S, 0.03 * S, 2, 2.5)), matSteel));
    pwrBox.position.set(-0.96 * S, L.plinthH + 0.19 * S, -0.68 * S);
    pwrBox.rotation.y = 0.55;
    animGroup.add(pwrBox);

    const finGeo = makeRoundedBox(0.36 * S, 0.028 * S, 0.06 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`flak_power_fin_${f + 1}`, finGeo, matArmorDark);
        fin.position.set(-1.05 * S, L.plinthH + 0.10 * S + f * 0.10 * S, -0.82 * S);
        fin.rotation.y = 0.55;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [-0.84 * S, L.plinthH + 0.32 * S, -0.56 * S],
        [-0.76 * S, L.plinthH + 0.38 * S, -0.46 * S],
        [-0.64 * S, L.plinthH + 0.30 * S, -0.36 * S]
    ], 0.038 * S, 10, 8);
    animGroup.add(makeMesh('flak_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    const portFlangeGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.03 * S], [0.072 * S, 0.03 * S], [0.072 * S, 0.12 * S], [0, 0.12 * S]], 12);
    const portFlange = makeMesh('flak_power_port_flange', portFlangeGeo, matBrass);
    portFlange.rotation.z = Math.PI * 0.5;
    portFlange.position.set(-1.14 * S, L.plinthH + 0.20 * S, -0.78 * S);
    animGroup.add(portFlange);
    portFlangeGeo.dispose();

    if (hasRadarAndShield) {
        const crate = markNamedPart(makeMesh('flak_reserve_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.30 * S, 0.32 * S, 0.025 * S, 2, 2.5)), matArmorDark));
        crate.position.set(0.92 * S, L.plinthH + 0.14 * S, 0.64 * S);
        crate.rotation.y = -0.45;
        animGroup.add(crate);
        const claspGeo = makeRoundedBox(0.06 * S, 0.10 * S, 0.03 * S, 0.008 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const clasp = makeMesh(`flak_crate_clasp_${sgn > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
            clasp.position.set(0.92 * S + sgn * 0.14 * S * Math.cos(-0.45) + 0.16 * S * Math.sin(-0.45), L.plinthH + 0.21 * S, 0.64 * S - sgn * 0.14 * S * Math.sin(-0.45) + 0.16 * S * Math.cos(-0.45));
            clasp.rotation.y = -0.45;
            animGroup.add(clasp);
        }
        claspGeo.dispose();
    }

    // ---- 2. 360° Rotating Turret Carriage (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDeck * 0.96, 0], [L.rDeck, 0.03 * S],
        [L.rDeck, L.deckH - 0.02 * S], [L.rDeck * 0.94, L.deckH], [0, L.deckH]
    ], 18));
    turretYaw.add(markNamedPart(makeMesh('flak_turntable_deck', deckGeo, matSteelRot)));
    deckGeo.dispose();

    // Twin sloped trunnion cheeks forming an open U-cradle bay (clear width 0.88 * S > breechW 0.72 * S)
    const cheekPts = [
        [-0.48 * S, 0.10 * S],
        [0.46 * S, 0.10 * S],
        [0.34 * S, 0.74 * S],
        [-0.18 * S, 0.78 * S],
        [-0.48 * S, 0.56 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.14 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`flak_trunnion_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * L.cheekX, 0, 0);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    const capGeo = makeLatheProfile([[0, -0.05 * S], [0.13 * S, -0.05 * S], [0.13 * S, 0.05 * S], [0.10 * S, 0.07 * S], [0, 0.07 * S]], 12);
    capGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`flak_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.position.set(sgn * (L.cheekX + 0.07 * S), L.trunnionRelY, L.trunnionRelZ);
        if (sgn < 0) cap.rotation.y = Math.PI;
        turretYaw.add(cap);
    }
    capGeo.dispose();

    // Rear counterweight bustle (back_34 focal anchor) + louvers + unit badge + status beacon
    const bustleMesh = markNamedPart(makeMesh('flak_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(0.98 * S, 0.56 * S, 0.48 * S, 0.045 * S, 2, 2.45)), matArmor));
    bustleMesh.position.set(0, 0.42 * S, -0.58 * S);
    turretYaw.add(bustleMesh);

    const ventGeo = makeRecessedPanel(0.32 * S, 0.24 * S, 0.08 * S, 0.035 * S, 0.04 * S, 0.01 * S);
    for (const sgn of [-1, 1]) {
        const vent = makeMesh(`flak_bustle_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matSteel);
        vent.position.set(sgn * 0.24 * S, 0.44 * S, -0.81 * S);
        vent.rotation.y = Math.PI;
        turretYaw.add(vent);
    }
    ventGeo.dispose();

    mountSurfaceDecal('flak_unit_decal', bustleMesh, matUnitDecal, [0.34 * S, 0.34 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    const beaconBase = makeMesh('flak_beacon_base', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.04 * S], [0.068 * S, 0.07 * S], [0, 0.07 * S]], 10), matSteel);
    beaconBase.position.set(-0.30 * S, 0.69 * S, -0.62 * S);
    const beaconDome = makeMesh('flak_status_beacon', new THREE.SphereGeometry(0.068 * S, 12, 10), matGlow, false);
    beaconDome.position.set(-0.30 * S, 0.77 * S, -0.62 * S);
    turretYaw.add(beaconBase, beaconDome);

    // Gunner optronics rangefinder pod on outer left cheek (-X) + circular azimuth dial
    const optPod = markNamedPart(makeMesh('flak_optronics_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.46 * S, 0.03 * S, 2, 2.5)), matArmorDark));
    optPod.position.set(-(L.cheekX + 0.18 * S), 0.56 * S, 0.08 * S);
    turretYaw.add(optPod);

    const lensRimGeo = new THREE.TorusGeometry(0.095 * S, 0.02 * S, 8, 16);
    const lensRim = makeMesh('flak_optic_rim', lensRimGeo, matSteel);
    lensRim.position.set(-(L.cheekX + 0.18 * S), 0.58 * S, 0.31 * S);
    const opticLens = makeMesh('flak_optic_lens', new THREE.SphereGeometry(0.086 * S, 12, 10), matOptic, false);
    opticLens.scale.set(1, 1, 0.45);
    opticLens.position.set(-(L.cheekX + 0.18 * S), 0.58 * S, 0.30 * S);
    const reticleRing = makeMesh('flak_optic_reticle', new THREE.TorusGeometry(0.052 * S, 0.008 * S, 6, 16), matGlow, false);
    reticleRing.position.set(-(L.cheekX + 0.18 * S), 0.58 * S, 0.33 * S);
    turretYaw.add(lensRim, opticLens, reticleRing);
    lensRimGeo.dispose();

    const dialPodGeo = makeLatheProfile([[0, 0], [0.105 * S, 0], [0.105 * S, 0.04 * S], [0.092 * S, 0.05 * S], [0, 0.05 * S]], 16);
    dialPodGeo.rotateZ(Math.PI * 0.5);
    const dialHousing = makeMesh('flak_dial_housing', dialPodGeo, matSteel);
    dialHousing.position.set(-(L.cheekX + 0.31 * S), 0.56 * S, 0.02 * S);
    turretYaw.add(dialHousing);
    dialPodGeo.dispose();
    mountSurfaceDecal('flak_azimuth_dial', dialHousing, matDialDecal, [0.16 * S, 0.16 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    // Optional Rotating Radar Dish (on turretYaw, clear of barrels) + Flank Gun Shields
    if (hasRadarAndShield) {
        const mast = makeMesh('flak_radar_mast', makeLatheProfile([[0, 0], [0.085 * S, 0], [0.075 * S, 0.12 * S], [0.055 * S, 0.42 * S], [0, 0.42 * S]], 10), matSteel);
        mast.position.set(0.36 * S, 0.68 * S, -0.58 * S);
        turretYaw.add(mast);

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', turretYaw, [0.36 * S, 1.12 * S, -0.58 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const radarHub = makeMesh('flak_radar_hub', makeRoundedBox(0.16 * S, 0.14 * S, 0.18 * S, 0.025 * S, 1, 2.5), matArmorDark);
        radarPivot.add(radarHub);

        const dishGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0.015 * S], [0.24 * S, 0.055 * S], [0.32 * S, 0.12 * S],
            [0.32 * S, 0.145 * S], [0.23 * S, 0.08 * S], [0.11 * S, 0.04 * S], [0, 0.035 * S]
        ], 18);
        dishGeo.rotateX(Math.PI * 0.5);
        const dishMesh = markNamedPart(makeMesh('flak_radar_dish', dishGeo, matSteelRot));
        dishMesh.position.set(0, 0.10 * S, 0.08 * S);
        dishMesh.rotation.x = -0.22;
        radarPivot.add(dishMesh);
        dishGeo.dispose();

        const feedHorn = makeMesh('flak_radar_horn', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.024 * S, 0.08 * S], [0, 0.08 * S]], 8), matBrass);
        feedHorn.rotation.x = -Math.PI * 0.5 - 0.22;
        feedHorn.position.set(0, 0.16 * S, 0.34 * S);
        radarPivot.add(feedHorn);

        for (const [si, sx, sy] of [[1, 0, 0.26 * S], [2, -0.20 * S, -0.02 * S], [3, 0.20 * S, -0.02 * S]]) {
            makeStrutBetween(`flak_radar_strut_${si}`, [sx, 0.10 * S + sy, 0.18 * S], [0, 0.16 * S, 0.32 * S], 0.012 * S, matSteel, { parent: radarPivot, embed: 0.015 * S });
        }

        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.66 * S, 0.08 * S, 0.02 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const shield = markNamedPart(makeMesh(`flak_gun_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matArmor));
            shield.position.set(sgn * (L.cheekX + 0.08 * S), 0.46 * S, 0.44 * S);
            shield.rotation.set(-0.26, sgn * 0.28, 0);
            turretYaw.add(shield);
        }
        shieldGeo.dispose();
    }

    // ---- 3. Elevating Gun Cradle (barrel_pitch_pivot -> barrel_pitch_offset) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionRelY, L.trunnionRelZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 8] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitch, 'barrel_pitch_offset', { rot: [-L.elevRad, 0, 0] });

    const breechMesh = markNamedPart(makeMesh('flak_breech_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.breechW, L.breechH, L.breechD, 0.04 * S, 2, 2.45)), matSteel));
    breechMesh.position.set(0, 0, -0.04 * S);
    barrelPitchOffset.add(breechMesh);

    const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.07 * S, 0.56 * S, 0.016 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const plate = makeMesh(`flak_breech_hatch_${sgn > 0 ? 'l' : 'r'}`, topPlateGeo, matArmor);
        plate.position.set(sgn * 0.18 * S, L.breechH * 0.5 + 0.025 * S, -0.06 * S);
        barrelPitchOffset.add(plate);
    }
    topPlateGeo.dispose();

    // Side-mounted brass flak drum magazines + curved ammo chutes
    const rDrum = 0.18 * S;
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.09 * S], [rDrum * 0.92, -0.09 * S], [rDrum, -0.07 * S],
        [rDrum, 0.07 * S], [rDrum * 0.92, 0.09 * S], [0, 0.09 * S]
    ], 16));
    drumGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const drum = markNamedPart(makeMesh(`flak_ammo_drum_${sgn > 0 ? 'l' : 'r'}`, drumGeo, matBrass));
        drum.position.set(sgn * (L.breechW * 0.5 + 0.12 * S), 0.12 * S, -0.14 * S);
        barrelPitchOffset.add(drum);
        const chuteGeo = makeTaperedTube([
            [sgn * (L.breechW * 0.5 + 0.08 * S), 0.10 * S, -0.14 * S],
            [sgn * (L.breechW * 0.5 - 0.04 * S), 0.08 * S, -0.08 * S]
        ], 0.055 * S, 6, 8, { profile: 'rect', aspect: 0.7 });
        barrelPitchOffset.add(makeMesh(`flak_ammo_chute_${sgn > 0 ? 'l' : 'r'}`, chuteGeo, matArmorDark));
        chuteGeo.dispose();
    }
    drumGeo.dispose();

    // Twin coupled elevation hydraulic pistons (turretYaw -> barrelPitchOffset)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `elev_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw, [sgn * 0.30 * S, 0.18 * S, 0.38 * S],
            barrelPitchOffset, [sgn * 0.30 * S, -0.20 * S, 0.24 * S],
            [0.048 * S, 0.028 * S],
            { cylinder: matArmorDark, rod: matBrass },
            { embed: 0.02 * S, maxStrokeRatio: 1.55 }
        );
    }

    // ---- 4. Recoiling Multi-Barrel Flak Array (recoil_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelOffsets = barrelConfig === 'quad'
        ? [
            ['tl', 0.17 * S, 0.12 * S],
            ['tr', -0.17 * S, 0.12 * S],
            ['bl', 0.17 * S, -0.12 * S],
            ['br', -0.17 * S, -0.12 * S]
        ]
        : [
            ['l', 0.19 * S, 0],
            ['r', -0.19 * S, 0]
        ];

    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.26 * S],
        [L.rBarrelBase * 1.25, 0.26 * S],
        [L.rBarrelBase * 1.25, 0.56 * S],
        [L.rBarrelBase, 0.60 * S],
        [L.rBarrelTip, 0.30 * S + L.barrelLen - 0.22 * S],
        [L.rBarrelTip * 1.15, 0.30 * S + L.barrelLen - 0.20 * S],
        [L.rBarrelTip * 1.15, 0.30 * S + L.barrelLen - 0.14 * S],
        [L.rBarrelTip * 1.62, 0.30 * S + L.barrelLen],
        [L.rBarrelTip * 1.32, 0.30 * S + L.barrelLen],
        [L.rBarrelTip * 0.72, 0.30 * S + L.barrelLen - 0.12 * S],
        [0, 0.30 * S + L.barrelLen - 0.12 * S]
    ], 14));
    barrelGeo.rotateX(Math.PI * 0.5);

    const jacketGeo = makeLatheProfile([
        [0, 0.58 * S], [L.rBarrelBase * 1.18, 0.58 * S],
        [L.rBarrelBase * 1.18, 0.96 * S], [0, 0.96 * S]
    ], 12);
    jacketGeo.rotateX(Math.PI * 0.5);

    const muzzleRingGeo = new THREE.TorusGeometry(L.rBarrelTip * 1.28, 0.012 * S, 8, 14);

    for (const [tag, bx, by] of barrelOffsets) {
        const bMesh = markNamedPart(makeMesh(`flak_barrel_${tag}`, barrelGeo, matSteel));
        bMesh.position.set(bx, by, 0);
        const jMesh = makeMesh(`flak_cooling_jacket_${tag}`, jacketGeo, matArmorDark);
        jMesh.position.set(bx, by, 0);
        const rMesh = makeMesh(`flak_muzzle_ring_${tag}`, muzzleRingGeo, matGlow, false);
        rMesh.position.set(bx, by, 0.30 * S + L.barrelLen - 0.17 * S);
        recoilPivot.add(bMesh, jMesh, rMesh);
    }
    barrelGeo.dispose();
    jacketGeo.dispose();
    muzzleRingGeo.dispose();

    if (barrelConfig === 'twin') {
        const recupGeo = makeLatheProfile([
            [0, 0.32 * S], [0.068 * S, 0.32 * S], [0.068 * S, 1.16 * S], [0.052 * S, 1.20 * S], [0, 1.20 * S]
        ], 12);
        recupGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const recup = makeMesh(`flak_recuperator_${sgn > 0 ? 'top' : 'bot'}`, recupGeo, matBrass);
            recup.position.set(0, sgn * 0.13 * S, 0);
            recoilPivot.add(recup);
        }
        recupGeo.dispose();
    }

    const clampW = barrelConfig === 'quad' ? 0.52 * S : 0.56 * S;
    const clampH = barrelConfig === 'quad' ? 0.42 * S : 0.24 * S;
    const clampYoke = markNamedPart(makeMesh('flak_barrel_clamp', bakeConvexEdgeHighlight(makeRoundedBox(clampW, clampH, 0.16 * S, 0.028 * S, 2, 2.5)), matArmor));
    clampYoke.position.set(0, 0, 1.04 * S);
    recoilPivot.add(clampYoke);

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-1.26 * S, L.plinthH + 0.20 * S, -0.78 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, pedestalMesh], { name: 'col_flak_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([bustleMesh, optPod], { name: 'col_flak_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_flak_barrels', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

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