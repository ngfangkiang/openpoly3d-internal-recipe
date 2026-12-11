// Asset: rts_missile_battery | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Armored RTS missile defense battery with 360-deg slew turret, telescoping elevation pistons, and multi-cell rocket pod.

export const meta = {
    id: 'rts_missile_battery',
    name: 'RTS Missile Battery',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_yaw', 'barrel_elevation', 'missile_salvo'],
    sceneTags: ['rts', 'missile', 'battery', 'turret', 'defense', 'military', 'base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_vanguard', options: ['olive_vanguard', 'cobalt_alliance', 'crimson_dominion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podRows: { type: 'number', group: 'proportion', default: 2, min: 2, max: 3, step: 1 },
        hasRadarAndShield: { type: 'boolean', group: 'structure', default: true },
        launchElevDeg: { type: 'number', group: 'proportion', default: 16, min: 0, max: 32, step: 4 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard 4-Cell Battery',
            values: { colorway: 'olive_vanguard', accentColor: '', podRows: 2, hasRadarAndShield: true, launchElevDeg: 16, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Light Launcher',
            values: { colorway: 'olive_vanguard', accentColor: '', podRows: 2, hasRadarAndShield: false, launchElevDeg: 8, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Dominion 6-Cell Heavy',
            values: { colorway: 'crimson_dominion', accentColor: '', podRows: 3, hasRadarAndShield: true, launchElevDeg: 24, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Alert Lock-On',
            values: { colorway: 'cobalt_alliance', accentColor: '#00E5FF', podRows: 2, hasRadarAndShield: true, launchElevDeg: 20, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Level Salvo 6-Cell',
            values: { colorway: 'crimson_dominion', accentColor: '#FF9E2C', podRows: 3, hasRadarAndShield: false, launchElevDeg: 0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_command_center', 'rts_power_generator', 'rts_radar_array', 'rts_gun_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeCurvedPatch, makeStrutBetween, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_vanguard', 'cobalt_alliance', 'crimson_dominion'], 'olive_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podRows = clampInt(options.podRows, 2, 3, 2);
    const hasRadarAndShield = options.hasRadarAndShield !== undefined ? Boolean(options.hasRadarAndShield) : true;
    const launchElevDeg = clamp(options.launchElevDeg, 0, 32, 16);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, podRows, hasRadarAndShield, launchElevDeg, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_vanguard: { armor: '#4F6648', trim: '#384048', concrete: '#777F88', steel: '#B4C0CC', warhead: '#D88A2C', glow: '#FF9E2C', badge: '#E6B84C', code: 'SAM-04' },
        cobalt_alliance: { armor: '#355D8C', trim: '#2E3642', concrete: '#76808C', steel: '#BCC8D4', warhead: '#DCE4EC', glow: '#00E5FF', badge: '#64D2FF', code: 'AEG-07' },
        crimson_dominion: { armor: '#8A343C', trim: '#343840', concrete: '#6E747E', steel: '#B6C0CA', warhead: '#E09F3E', glow: '#FF3B6B', badge: '#FF7043', code: 'DOM-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_vanguard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const podHBase = podRows === 3 ? 1.16 : 0.84;
    const L = strictLayout({
        S,
        podRows,
        launchElevRad: (launchElevDeg * Math.PI) / 180,
        rPlinth: 1.72 * S,
        plinthH: 0.24 * S,
        shaftW: 2.04 * S,
        shaftH: 1.12 * S,
        shaftD: 2.04 * S,
        collarH: 0.16 * S,
        rSlew: 0.86 * S,
        yawPivotY: (0.24 + 1.12 + 0.14) * S,
        deckW: 1.66 * S,
        deckH: 0.26 * S,
        deckD: 1.78 * S,
        cheekX: 0.72 * S,
        trunnionLocalY: 0.92 * S,
        podW: 1.12 * S,
        podH: podHBase * S,
        podD: 1.56 * S,
        rTube: 0.145 * S,
        rWarhead: 0.108 * S,
        radarX: 0.68 * S,
        radarZ: -0.64 * S,
        radarTopY: 1.18 * S,
        rMast: 0.062 * S,
        rLens: 0.085 * S
    });

    const matConcrete = makeMat('mat_bat_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_bat_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.48, metalness: 0.18, hdrMetalness: 0.36, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matSteel = makeMat('mat_bat_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_bat_slew_gear', 'metal_hardware', {
        color: '#9BA8B6', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matWarhead = makeMat('mat_bat_warhead', 'secondary_trim', {
        color: pal.warhead, roughness: 0.40, metalness: 0.16, hdrMetalness: 0.32
    });
    const matGlass = makeMat('mat_bat_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bat_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHatchDecal = makeCanvasDecal('mat_bat_hatch_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B84C';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 20, 0);
            ctx2d.lineTo(i - 40, 64);
            ctx2d.lineTo(i - 60, 64);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#252B33';
        ctx2d.fillRect(0, 64, w, h - 128);
        ctx2d.strokeStyle = pal.badge;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(26, 86, w - 52, h - 172);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 72px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.code, w * 0.5, h * 0.44, w - 84);
        ctx2d.fillStyle = pal.badge;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('BLAST ZONE', w * 0.5, h * 0.66, w - 84);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.fillRect(0, h - 54, w, 54);
    }, { width: 512, height: 512, roughness: 0.54, metalness: 0.12 });

    const matPodStencil = makeCanvasDecal('mat_bat_pod_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(24, 28, 34, 0.82)';
        ctx2d.fillRect(18, 56, w - 36, h - 112);
        ctx2d.strokeStyle = pal.badge;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(28, 66, w - 56, h - 132);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.code, w * 0.5, h * 0.45, w - 90);
        ctx2d.fillStyle = pal.badge;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('ARMED // AUTO', w * 0.5, h * 0.68, w - 90);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.14 });

    const matTelemetry = makeCanvasDecal('mat_bat_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.34, h * 0.5, h * 0.30, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let b = 0; b < 4; b++) {
            ctx2d.fillRect(w * 0.60, h * (0.24 + b * 0.15), w * (0.24 - b * 0.03), h * 0.08);
        }
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('LOCK', w * 0.60, h * 0.84, w * 0.34);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.18, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_vanguard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bat_armor) matByName.mat_bat_armor.color.set(p.armor);
        if (matByName.mat_bat_trim) matByName.mat_bat_trim.color.set(p.trim);
        if (matByName.mat_bat_concrete) matByName.mat_bat_concrete.color.set(p.concrete);
        if (matByName.mat_bat_steel) matByName.mat_bat_steel.color.set(p.steel);
        if (matByName.mat_bat_warhead) matByName.mat_bat_warhead.color.set(p.warhead);
        if (matByName.mat_bat_emissive) {
            matByName.mat_bat_emissive.color.set(g);
            setDayEmissive(matByName.mat_bat_emissive, g, 0.28);
            setNightEmissive(matByName.mat_bat_emissive, g, 1.55);
        }
        if (matByName.mat_bat_telemetry) {
            setDayEmissive(matByName.mat_bat_telemetry, g, 0.26);
            setNightEmissive(matByName.mat_bat_telemetry, g, 1.35);
        }
    });

    // ---- 1. Static Octagonal Fortified Bunker Base (animGroup) ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4 + Math.PI / 8;
        octPts.push([Math.cos(ang) * L.rPlinth, Math.sin(ang) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.035 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('battery_base_plinth', plinthGeo, matConcrete));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.34 * S, 0.52 * S, 0.04 * S, 2, 2.45, 0.84));
    const padGeo = makeRoundedBox(0.46 * S, 0.08 * S, 0.56 * S, 0.02 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.04 * S], [0.028 * S, 0.055 * S], [0, 0.055 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const dist = L.rPlinth * 0.72;
        const lx = Math.cos(ang) * dist;
        const lz = Math.sin(ang) * dist;
        const lug = makeMesh(`battery_anchor_lug_${i + 1}`, lugGeo, matTrim);
        lug.position.set(lx, L.plinthH + 0.14 * S, lz);
        lug.rotation.y = -ang + Math.PI * 0.5;
        const pad = makeMesh(`battery_lug_pad_${i + 1}`, padGeo, matSteel);
        pad.position.set(lx, L.plinthH + 0.025 * S, lz);
        pad.rotation.y = -ang + Math.PI * 0.5;
        const bolt = makeMesh(`battery_lug_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(lx, L.plinthH + 0.30 * S, lz);
        animGroup.add(lug, pad, bolt);
    }
    lugGeo.dispose(); padGeo.dispose(); boltGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.14 * S, 2, 2.45, 0.86));
    const shaftMesh = markNamedPart(makeMesh('battery_bunker_shaft', shaftGeo, matConcrete));
    shaftMesh.position.set(0, L.plinthH - 0.02 * S + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.98 * S, 0], [0.98 * S, 0.05 * S],
        [0.92 * S, 0.09 * S], [0.92 * S, L.collarH], [0, L.collarH]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('battery_armor_collar', collarGeo, matTrim));
    collarMesh.position.set(0, L.plinthH + L.shaftH - 0.04 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // Recessed front access hatch mounted proud of tapered shaft via mountOnBounds
    const hatchMesh = markNamedPart(makeMesh('battery_front_hatch', makeRecessedPanel(0.84 * S, 0.74 * S, 0.22 * S, 0.08 * S, 0.10 * S, 0.018 * S), matTrim));
    mountOnBounds(hatchMesh, shaftMesh, '+z', 0.02 * S, [0, -0.08 * S, 0], animGroup);
    mountSurfaceDecal('battery_hatch_stencil', hatchMesh, matHatchDecal, [0.58 * S, 0.50 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.10 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear power cooling bay (-Z back-3/4 detail)
    const rearBay = makeMesh('battery_rear_vent_bay', makeRecessedPanel(0.96 * S, 0.62 * S, 0.20 * S, 0.08 * S, 0.09 * S, 0.016 * S, { face: '-z' }), matTrim);
    mountOnBounds(rearBay, shaftMesh, '-z', 0.02 * S, [0, -0.06 * S, 0], animGroup);
    const louverGeo = makeRoundedBox(0.74 * S, 0.055 * S, 0.07 * S, 0.012 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`battery_rear_louver_${f + 1}`, louverGeo, matSteel);
        fin.position.set(0, rearBay.position.y - 0.14 * S + f * 0.14 * S, rearBay.position.z - 0.06 * S);
        fin.rotation.x = 0.24;
        animGroup.add(fin);
    }
    louverGeo.dispose();

    // Low-profile asymmetric side power/ammo crate (strictly inside plinth & below yawPivotY - 0.20*S)
    const crateBox = markNamedPart(makeMesh('battery_side_power_box', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.54 * S, 0.76 * S, 0.04 * S, 2, 2.5)), matArmor));
    crateBox.position.set(-1.12 * S, L.plinthH + 0.25 * S, -0.10 * S);
    const crateLatch = makeMesh('battery_side_power_latch', makeRoundedBox(0.06 * S, 0.14 * S, 0.24 * S, 0.014 * S, 1, 2.5), matSteel);
    crateLatch.position.set(-1.35 * S, L.plinthH + 0.30 * S, -0.10 * S);
    animGroup.add(crateBox, crateLatch);

    // Front plinth warning beacons (strictly inside plinth & far below turret sweep)
    const bBaseGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.06 * S], [0.065 * S, 0.09 * S], [0, 0.09 * S]], 10);
    const bDomeGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.055 * S], [0.04 * S, 0.085 * S], [0, 0.095 * S]], 10);
    for (const sgn of [-1, 1]) {
        const bx = sgn * 0.82 * S;
        const bz = 1.24 * S;
        const bBase = makeMesh(`battery_beacon_base_${sgn > 0 ? 'l' : 'r'}`, bBaseGeo, matTrim);
        bBase.position.set(bx, L.plinthH - 0.01 * S, bz);
        const bDome = makeMesh(`battery_beacon_dome_${sgn > 0 ? 'l' : 'r'}`, bDomeGeo, matGlow, false);
        bDome.position.set(bx, L.plinthH + 0.07 * S, bz);
        animGroup.add(bBase, bDome);
    }
    bBaseGeo.dispose(); bDomeGeo.dispose();

    // ---- 2. 360-Deg Rotary Turret Yaw Assembly (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(24, L.rSlew, L.rSlew * 0.90, 0.45), 0.12 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewRing = markNamedPart(makeMesh('turret_slew_ring', slewGeo, matGear));
    slewRing.position.set(0, 0.04 * S, 0);
    turretYaw.add(slewRing);
    slewGeo.dispose();

    const deckMesh = markNamedPart(makeMesh('turret_deck_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.08 * S, 2, 2.45)), matArmor));
    deckMesh.position.set(0, 0.22 * S, -0.04 * S);
    turretYaw.add(deckMesh);

    // Twin U-shaped trunnion cheeks supporting barrel_pitch_pivot clear of deck
    const cheekPts = [
        [-0.48 * S, 0.24 * S], [0.46 * S, 0.24 * S],
        [0.34 * S, 0.98 * S], [0.16 * S, 1.08 * S],
        [-0.18 * S, 1.08 * S], [-0.42 * S, 0.88 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.16 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    const capGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.05 * S], [0.11 * S, 0.085 * S], [0, 0.085 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTrim));
        cheek.position.set(sgn * L.cheekX, 0, 0);
        const cap = makeMesh(`turret_bearing_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matSteel);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cheekX + 0.075 * S), L.trunnionLocalY, 0);
        turretYaw.add(cheek, cap);
    }
    cheekGeo.dispose(); capGeo.dispose();

    // Rear armored counterweight & fire-control bustle (-Z)
    const bustleMesh = markNamedPart(makeMesh('turret_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.56 * S, 0.54 * S, 0.06 * S, 2, 2.45)), matArmor));
    bustleMesh.position.set(0, 0.54 * S, -0.68 * S);
    turretYaw.add(bustleMesh);
    mountSurfaceDecal('turret_rear_telemetry', bustleMesh, matTelemetry, [0.58 * S, 0.28 * S], {
        face: '-z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.006 * S, parent: turretYaw
    });
    const ribGeo = makeRoundedBox(0.92 * S, 0.05 * S, 0.06 * S, 0.012 * S, 1, 2.6);
    for (let r = 0; r < 3; r++) {
        const rib = makeMesh(`turret_bustle_rib_${r + 1}`, ribGeo, matTrim);
        rib.position.set(0, 0.84 * S, -0.52 * S - r * 0.14 * S);
        turretYaw.add(rib);
    }
    ribGeo.dispose();

    // Always-present asymmetric comms whip antenna on -X rear shoulder
    const whipBase = makeMesh('turret_comms_base', makeRoundedBox(0.18 * S, 0.16 * S, 0.18 * S, 0.03 * S, 1, 2.5), matTrim);
    whipBase.position.set(-0.62 * S, 0.86 * S, -0.74 * S);
    const whipMast = makeMesh('turret_comms_whip', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.012 * S, 0.72 * S], [0, 0.74 * S]], 8), matSteel);
    whipMast.position.set(-0.62 * S, 0.92 * S, -0.74 * S);
    const whipTip = makeMesh('turret_comms_tip', makeLatheProfile([[0, 0], [0.032 * S, 0.015 * S], [0.024 * S, 0.05 * S], [0, 0.062 * S]], 8), matGlow, false);
    whipTip.position.set(-0.62 * S, 1.65 * S, -0.74 * S);
    turretYaw.add(whipBase, whipMast, whipTip);

    // Optional Fire-Control Radar Mast + Spinning Dish + Side Blast Shields (all on turretYaw -> zero 360-deg clip!)
    if (hasRadarAndShield) {
        const mastMesh = markNamedPart(makeMesh('radar_mast', makeLatheProfile([
            [0, 0], [L.rMast * 1.35, 0], [L.rMast * 1.15, 0.12 * S], [L.rMast, 0.56 * S], [0, 0.56 * S]
        ], 10), matTrim));
        mastMesh.position.set(L.radarX, 0.64 * S, L.radarZ);
        const mastCollar = makeMesh('radar_mast_collar', makeLatheProfile([
            [0, 0], [L.rMast * 1.65, 0], [L.rMast * 1.65, 0.08 * S], [0, 0.08 * S]
        ], 10), matSteel);
        mastCollar.position.set(L.radarX, 0.64 * S, L.radarZ);
        turretYaw.add(mastMesh, mastCollar);

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [L.radarX, L.radarTopY, L.radarZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const dishHub = makeMesh('radar_dish_hub', makeRoundedBox(0.16 * S, 0.18 * S, 0.18 * S, 0.03 * S, 1, 2.5), matTrim);
        dishHub.position.set(0, 0.08 * S, 0);
        const dishMesh = markNamedPart(makeMesh('radar_dish_panel', makeCurvedPatch(0.62 * S, 0.34 * S, 0.045 * S, 0.22, 0.06, { segX: 8, segY: 4, oval: 0.35 }), matSteel));
        dishMesh.position.set(0, 0.20 * S, 0.04 * S);
        const feedHorn = makeMesh('radar_feed_horn', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.025 * S, 0.14 * S], [0, 0.14 * S]], 8), matTrim);
        feedHorn.rotation.x = Math.PI * 0.5;
        feedHorn.position.set(0, 0.20 * S, 0.10 * S);
        const feedTip = makeMesh('radar_emitter_tip', makeLatheProfile([[0, 0], [0.036 * S, 0.018 * S], [0.022 * S, 0.05 * S], [0, 0.06 * S]], 8), matGlow, false);
        feedTip.rotation.x = Math.PI * 0.5;
        feedTip.position.set(0, 0.20 * S, 0.23 * S);
        rotorPivot.add(dishHub, dishMesh, feedHorn, feedTip);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`radar_feed_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.18 * S, 0.20 * S, 0.05 * S], [0, 0.20 * S, 0.22 * S], 0.012 * S, matTrim, { parent: rotorPivot, embed: 0.015 * S });
        }

        const shieldPts = [
            [-0.44 * S, 0.28 * S], [0.56 * S, 0.28 * S],
            [0.64 * S, 0.62 * S], [0.36 * S, 0.94 * S],
            [-0.36 * S, 0.94 * S], [-0.52 * S, 0.58 * S]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.075 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
        for (const sgn of [-1, 1]) {
            const shield = markNamedPart(makeMesh(`turret_blast_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matArmor));
            shield.position.set(sgn * (L.cheekX + 0.15 * S), 0, 0.04 * S);
            turretYaw.add(shield);
        }
        shieldGeo.dispose();
    }

    // ---- 3. Elevating Missile Pod Assembly (barrel_pitch_pivot -> barrelOffset -> recoil_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 8] }
    }));
    const barrelOffset = makeOffsetGroup(barrelPitch, 'barrel_elev_offset', { rot: [-L.launchElevRad, 0, 0] });
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-0.14 * S, 0] }, slideAxis: [0, 0, 1]
    }));

    // Coupled telescoping hydraulic pistons bridging turretYaw deck to barrelOffset cradle
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `elev_piston_${tag}`,
            turretYaw, [sgn * 0.54 * S, 0.34 * S, 0.44 * S],
            barrelOffset, [sgn * 0.54 * S, -L.podH * 0.36, 0.38 * S],
            [0.048 * S, 0.028 * S],
            { cylinder: matTrim, rod: matSteel },
            { embed: 0.025 * S, maxExtensionMeters: 0.46 * S }
        );
    }

    // Main armored missile launcher pod
    const podHousing = markNamedPart(makeMesh('pod_main_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.075 * S, 2, 2.45)), matArmor));
    podHousing.position.set(0, 0, 0);
    recoilPivot.add(podHousing);

    const podFrontBezel = markNamedPart(makeMesh('pod_front_bezel', makeRecessedPanel(L.podW * 0.94, L.podH * 0.92, 0.16 * S, 0.065 * S, 0.08 * S, 0.018 * S), matTrim));
    podFrontBezel.position.set(0, 0, L.podD * 0.5 + 0.02 * S);
    recoilPivot.add(podFrontBezel);

    const podRearExhaust = markNamedPart(makeMesh('pod_rear_exhaust_shroud', makeRecessedPanel(L.podW * 0.90, L.podH * 0.86, 0.16 * S, 0.07 * S, 0.08 * S, 0.016 * S, { face: '-z' }), matTrim));
    podRearExhaust.position.set(0, 0, -(L.podD * 0.5 + 0.02 * S));
    recoilPivot.add(podRearExhaust);

    // Side stiffening rails + faction decals on ±X of missile pod
    const sideRailGeo = makeRoundedBox(0.065 * S, 0.14 * S, L.podD * 0.76, 0.016 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`pod_side_rail_${sgn > 0 ? 'l' : 'r'}`, sideRailGeo, matTrim);
        rail.position.set(sgn * (L.podW * 0.5 + 0.015 * S), -L.podH * 0.24, 0);
        recoilPivot.add(rail);
        mountSurfaceDecal(`pod_side_stencil_${sgn > 0 ? 'l' : 'r'}`, podHousing, matPodStencil, [0.76 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', offsetUV: [0, 0.10 * S], surfaceOffset: 0.005 * S, parent: recoilPivot
        });
    }
    sideRailGeo.dispose();

    // Top electro-optics targeting pod & sensor lens
    const opticsBox = markNamedPart(makeMesh('pod_top_optics', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.52 * S, 0.04 * S, 2, 2.45)), matTrim));
    opticsBox.position.set(0, L.podH * 0.5 + 0.10 * S, 0.18 * S);
    const lensBezel = makeMesh('pod_optics_bezel', makeLatheProfile([[0, 0], [L.rLens * 1.25, 0], [L.rLens * 1.25, 0.06 * S], [L.rLens * 0.96, 0.075 * S], [0, 0.075 * S]], 12), matSteel);
    lensBezel.rotation.x = Math.PI * 0.5;
    lensBezel.position.set(0, L.podH * 0.5 + 0.10 * S, 0.43 * S);
    const lensCore = makeMesh('pod_optics_core', makeLatheProfile([[0, 0], [L.rLens * 0.72, 0], [L.rLens * 0.64, 0.045 * S], [0, 0.055 * S]], 10), matGlow, false);
    lensCore.rotation.x = Math.PI * 0.5;
    lensCore.position.set(0, L.podH * 0.5 + 0.10 * S, 0.44 * S);
    const lensGlass = makeMesh('pod_optics_glass', makeLatheProfile([[0, 0], [L.rLens * 0.92, 0], [L.rLens * 0.80, 0.055 * S], [0, 0.072 * S]], 12), matGlass, false);
    lensGlass.rotation.x = Math.PI * 0.5;
    lensGlass.position.set(0, L.podH * 0.5 + 0.10 * S, 0.455 * S);
    recoilPivot.add(opticsBox, lensBezel, lensCore, lensGlass);

    // Individual missile launch tubes & protruding warhead nosecones (2 columns x podRows)
    const tubeGeo = makeLatheProfile([
        [0, 0], [L.rTube, 0], [L.rTube, 0.14 * S],
        [L.rTube * 0.84, 0.15 * S], [L.rTube * 0.84, 0.04 * S], [0, 0.04 * S]
    ], 14);
    tubeGeo.rotateX(Math.PI * 0.5);
    const warheadGeo = makeLatheProfile([
        [0, 0], [L.rWarhead, 0], [L.rWarhead, 0.14 * S],
        [L.rWarhead * 0.76, 0.26 * S], [L.rWarhead * 0.34, 0.34 * S], [0, 0.37 * S]
    ], 12);
    warheadGeo.rotateX(Math.PI * 0.5);
    const seekerGeo = makeLatheProfile([[0, 0], [L.rWarhead * 0.34, 0], [L.rWarhead * 0.24, 0.045 * S], [0, 0.06 * S]], 10);
    seekerGeo.rotateX(Math.PI * 0.5);

    const colSpacing = 0.42 * S;
    const rowSpacing = 0.34 * S;
    const rowStartY = -((podRows - 1) * rowSpacing) * 0.5;
    let cellIdx = 0;
    for (let r = 0; r < podRows; r++) {
        for (let c = 0; c < 2; c++) {
            cellIdx++;
            const cx = (c === 0 ? -0.5 : 0.5) * colSpacing;
            const cy = rowStartY + r * rowSpacing;
            const tube = makeMesh(`missile_tube_${cellIdx}`, tubeGeo, matSteel);
            tube.position.set(cx, cy, L.podD * 0.5 - 0.02 * S);
            const warhead = makeMesh(`missile_warhead_${cellIdx}`, warheadGeo, matWarhead);
            warhead.position.set(cx, cy, L.podD * 0.5 - 0.04 * S);
            const seeker = makeMesh(`missile_seeker_${cellIdx}`, seekerGeo, matGlow, false);
            seeker.position.set(cx, cy, L.podD * 0.5 + 0.30 * S);
            recoilPivot.add(tube, warhead, seeker);
        }
    }
    tubeGeo.dispose(); warheadGeo.dispose(); seekerGeo.dispose();

    // ---- 4. Sockets & Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.podD * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_exhaust', recoilPivot, [0, 0, -(L.podD * 0.5 + 0.14 * S)], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([plinthMesh, shaftMesh, collarMesh], { name: 'col_bunker_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([slewRing, deckMesh, bustleMesh], { name: 'col_turret_deck', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([podHousing, podFrontBezel, opticsBox], { name: 'col_missile_pod', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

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