// Asset: anti_air_flak_turret | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// 360-deg slew yaw -> elevated anti-air flak pitch -> prismatic barrel recoil + spinning fire-control radar

export const meta = {
    id: 'anti_air_flak_turret',
    name: 'Anti-Air Flak Turret',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'anti_air_flak', 'night_beacons'],
    sceneTags: ['turret', 'flak', 'anti_air', 'tower_defense', 'military', 'cannon', 'radar'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_flak', options: ['olive_flak', 'desert_sand', 'naval_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'select', group: 'structure', default: 'quad', options: ['twin', 'quad'] },
        hasRadarDish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Quad Flak Battery', values: { colorway: 'olive_flak', accentColor: '', barrelCount: 'quad', hasRadarDish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Twin AA', values: { colorway: 'naval_steel', accentColor: '', barrelCount: 'twin', hasRadarDish: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Fortress Flak', values: { colorway: 'olive_flak', accentColor: '#FF9E2C', barrelCount: 'quad', hasRadarDish: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Radar Lock', values: { colorway: 'naval_steel', accentColor: '#00E5FF', barrelCount: 'quad', hasRadarDish: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Twin Radar', values: { colorway: 'desert_sand', accentColor: '#FF3B6B', barrelCount: 'twin', hasRadarDish: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['radar_command_bunker', 'heavy_mortar_emplacement', 'ammo_supply_depot', 'coastal_searchlight_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeCogPoints,
        makeStrutBetween, buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_flak', 'desert_sand', 'naval_steel'], 'olive_flak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = pick(options.barrelCount, ['twin', 'quad'], 'quad');
    const hasRadarDish = options.hasRadarDish !== undefined ? Boolean(options.hasRadarDish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasRadarDish, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_flak: { armor: '#4E5D46', trim: '#343D32', concrete: '#727880', steel: '#8B97A4', brass: '#D4A24C', hazard: '#E5A93B', glow: '#FF9E2C' },
        desert_sand: { armor: '#B89B72', trim: '#5A4A38', concrete: '#8A8074', steel: '#7D858E', brass: '#D4A24C', hazard: '#D95B43', glow: '#FF3B6B' },
        naval_steel: { armor: '#526275', trim: '#2E3744', concrete: '#6A717B', steel: '#A8B5C2', brass: '#CFA049', hazard: '#E5A93B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_flak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.46 * S,
        plinthH: 0.24 * S,
        rPedBot: 0.92 * S,
        rPedTop: 0.78 * S,
        pedH: 0.76 * S,
        slewH: 0.12 * S,
        yawY: (0.24 + 0.76 + 0.10) * S,
        rDeck: 0.86 * S,
        deckH: 0.20 * S,
        cheekX: 0.46 * S,
        cheekThick: 0.13 * S,
        trunnionY: 0.70 * S,
        trunnionZ: 0.08 * S,
        recoilStroke: 0.22 * S,
        barrelLen: 1.72 * S,
        rBarrelBase: 0.072 * S,
        rBarrelTip: 0.044 * S,
        muzzleZ: 1.98 * S,
        rDrum: 0.26 * S,
        drumW: 0.18 * S,
        rDish: 0.34 * S,
        isQuad: barrelCount === 'quad'
    });

    const matConcrete = makeMat('mat_flak_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_flak_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.18, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_flak_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.24
    });
    const matSteel = makeMat('mat_flak_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_flak_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_flak_slew_gear', 'metal_hardware', {
        color: '#424A56', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRadar = makeMat('mat_flak_radar_dish', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.30, metalness: 0.48, hdrMetalness: 0.82, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_flak_optics_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.64, depthWrite: false
    });
    const matGlow = makeMat('mat_flak_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_flak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flak_armor) matByName.mat_flak_armor.color.set(p.armor);
        if (matByName.mat_flak_trim) matByName.mat_flak_trim.color.set(p.trim);
        if (matByName.mat_flak_concrete) matByName.mat_flak_concrete.color.set(p.concrete);
        if (matByName.mat_flak_steel) matByName.mat_flak_steel.color.set(p.steel);
        if (matByName.mat_flak_brass) matByName.mat_flak_brass.color.set(p.brass);
        if (matByName.mat_flak_beacon_glow) {
            matByName.mat_flak_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_flak_beacon_glow, g, 0.28);
            setNightEmissive(matByName.mat_flak_beacon_glow, g, 1.65);
        }
    });

    // ---- 1. Static Armored Emplacement Base (strictly below yawY for 360-deg sweep clearance) ----
    const baseGroup = makeGroup('flak_base_group');
    animGroup.add(baseGroup);

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = makeBeveledExtrude(octPts, L.plinthH, 0.032 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 });
    const plinthMesh = markNamedPart(makeMesh('flak_octagonal_plinth', plinthGeo, matConcrete));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinthMesh);

    const outriggerPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.56 * S, 0.032 * S, 2, 2.5));
    const bumperGeo = makeRoundedBox(0.36 * S, 0.07 * S, 0.14 * S, 0.016 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.035 * S], [0.028 * S, 0.052 * S], [0, 0.052 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const cx = Math.cos(ang) * (L.rPlinth - 0.16 * S);
        const cz = Math.sin(ang) * (L.rPlinth - 0.16 * S);
        const pad = makeMesh(`flak_outrigger_pad_${i + 1}`, outriggerPadGeo, matTrim);
        pad.position.set(cx, L.plinthH + 0.06 * S, cz);
        pad.rotation.y = -ang + Math.PI * 0.5;
        baseGroup.add(pad);

        const bx = Math.cos(ang) * (L.rPlinth - 0.04 * S);
        const bz = Math.sin(ang) * (L.rPlinth - 0.04 * S);
        const bolt = makeMesh(`flak_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(bx, L.plinthH + 0.135 * S, bz);
        baseGroup.add(bolt);

        const hmx = Math.cos(ang) * (L.rPlinth - 0.34 * S);
        const hmz = Math.sin(ang) * (L.rPlinth - 0.34 * S);
        const bump = makeMesh(`flak_stop_bumper_${i + 1}`, bumperGeo, matArmor);
        bump.position.set(hmx, L.plinthH + 0.165 * S, hmz);
        bump.rotation.y = -ang + Math.PI * 0.5;
        baseGroup.add(bump);
    }
    outriggerPadGeo.dispose(); bumperGeo.dispose(); boltGeo.dispose();

    const pedPts = [
        [0, 0],
        [L.rPedBot, 0],
        [L.rPedBot, 0.14 * S],
        [L.rPedBot * 0.94, 0.20 * S],
        [L.rPedTop, L.pedH - 0.08 * S],
        [L.rPedTop * 1.05, L.pedH - 0.04 * S],
        [L.rPedTop * 1.05, L.pedH],
        [0, L.pedH]
    ];
    const pedMesh = markNamedPart(makeMesh('flak_armored_pedestal', makeLatheProfile(pedPts, 16), matArmor));
    pedMesh.position.set(0, L.plinthH - 0.02 * S, 0);
    baseGroup.add(pedMesh);

    const ribShape = [[0, 0], [0.24 * S, 0], [0.16 * S, L.pedH * 0.82], [0, L.pedH * 0.86]];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribShape, 0.14 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.02 * S }));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const rib = makeMesh(`flak_pedestal_buttress_${i + 1}`, ribGeo, matTrim);
        rib.position.set(Math.cos(ang) * (L.rPedTop * 0.88), L.plinthH - 0.01 * S, Math.sin(ang) * (L.rPedTop * 0.88));
        rib.rotation.y = -ang;
        baseGroup.add(rib);
    }
    ribGeo.dispose();

    const hatchMesh = markNamedPart(makeMesh('flak_service_hatch', makeRecessedPanel(0.48 * S, 0.42 * S, 0.12 * S, 0.055 * S, 0.055 * S, 0.012 * S), matTrim));
    mountOnBounds(hatchMesh, pedMesh, '+z', 0.04 * S, [0, -0.04 * S, 0], baseGroup);

    const matHazardDecal = makeCanvasDecal('mat_flak_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h * 0.72);
            ctx2d.lineTo(i + 32, h * 0.72);
            ctx2d.lineTo(i - 8, h);
            ctx2d.lineTo(i - 40, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h * 0.62);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AA-88', w * 0.5, h * 0.36, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.14 });
    mountSurfaceDecal('flak_hatch_stencil', hatchMesh, matHazardDecal, [0.34 * S, 0.30 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: baseGroup });

    // Low-profile asymmetric power junction box + conduit on plinth rear-left (strictly below yawY)
    const jBox = markNamedPart(makeMesh('flak_power_junction', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.34 * S, 0.32 * S, 0.025 * S, 2, 2.5)), matTrim));
    jBox.position.set(0.86 * S, L.plinthH + 0.16 * S, -0.78 * S);
    jBox.rotation.y = -0.35;
    baseGroup.add(jBox);
    makeStrutBetween('flak_power_conduit', [0.76 * S, L.plinthH + 0.24 * S, -0.68 * S], [0.54 * S, L.plinthH + 0.24 * S, -0.52 * S], 0.042 * S, matSteel, { parent: baseGroup, embed: 0.03 * S });

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rPedTop * 1.06, L.rPedTop * 0.94, 0.48), L.slewH, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('flak_slew_ring_gear', slewGearGeo, matGear));
    slewGear.position.set(0, L.plinthH + L.pedH + L.slewH * 0.36, 0);
    baseGroup.add(slewGear);

    // ---- 2. 360-Deg Rotating Turret Yaw Assembly ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckPts = [
        [0, 0],
        [L.rDeck, 0],
        [L.rDeck, L.deckH * 0.65],
        [L.rDeck * 0.94, L.deckH],
        [0, L.deckH]
    ];
    const deckMesh = markNamedPart(makeMesh('flak_turret_deck', makeLatheProfile(deckPts, 16), matArmor));
    turretYawPivot.add(deckMesh);

    const cheekProfile = [
        [-0.56 * S, L.deckH - 0.02 * S],
        [0.48 * S, L.deckH - 0.02 * S],
        [0.36 * S, L.trunnionY + 0.20 * S],
        [-0.08 * S, L.trunnionY + 0.24 * S],
        [-0.64 * S, L.deckH + 0.44 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, L.cheekThick, 0.022 * S, { axis: 'x', cornerRadius: 0.035 * S, bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([[0, 0], [0.15 * S, 0], [0.15 * S, 0.055 * S], [0.11 * S, 0.08 * S], [0, 0.08 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`flak_trunnion_cheek_${tag}`, cheekGeo, matArmor));
        cheek.position.set(sgn * L.cheekX, 0, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`flak_trunnion_cap_${tag}`, trunnionCapGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cheekX + L.cheekThick * 0.45), L.trunnionY, L.trunnionZ);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose(); trunnionCapGeo.dispose();

    const frontShield = markNamedPart(makeMesh('flak_front_glacis_shield', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.44 * S, 0.14 * S, 0.028 * S, 2, 2.5, 0.92)), matArmor));
    frontShield.position.set(0, L.deckH + 0.22 * S, 0.54 * S);
    frontShield.rotation.x = -0.34;
    turretYawPivot.add(frontShield);

    const bustle = markNamedPart(makeMesh('flak_counterweight_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.62 * S, 0.64 * S, 0.045 * S, 2, 2.45, 0.94)), matArmor));
    bustle.position.set(0, L.deckH + 0.34 * S, -0.64 * S);
    turretYawPivot.add(bustle);

    const bustleStripeDecal = makeCanvasDecal('mat_flak_bustle_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, h * 0.08, w, h * 0.14);
        ctx2d.fillRect(0, h * 0.78, w, h * 0.14);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 116px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FLAK 04', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.14 });
    mountSurfaceDecal('flak_bustle_badge', bustle, bustleStripeDecal, [0.76 * S, 0.34 * S], { face: '-z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005 * S, parent: turretYawPivot });

    const louverGeo = makeRoundedBox(0.86 * S, 0.042 * S, 0.06 * S, 0.01 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`flak_bustle_louver_${f + 1}`, louverGeo, matTrim);
        fin.position.set(0, L.deckH + 0.655 * S, -0.46 * S - f * 0.16 * S);
        turretYawPivot.add(fin);
    }
    louverGeo.dispose();

    const exhaustPipe = makeMesh('flak_rear_exhaust', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.30 * S], [0.095 * S, 0.34 * S], [0.065 * S, 0.38 * S], [0, 0.38 * S]], 10), matTrim);
    exhaustPipe.position.set(-0.36 * S, L.deckH + 0.58 * S, -0.84 * S);
    exhaustPipe.rotation.x = -0.22;
    turretYawPivot.add(exhaustPipe);

    // Twin side ammo drum hoppers + brass feed chutes
    const drumGeo = makeLatheProfile([[0, -L.drumW * 0.5], [L.rDrum, -L.drumW * 0.5], [L.rDrum, L.drumW * 0.5], [0, L.drumW * 0.5]], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    const drumCapGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.045 * S], [0, 0.045 * S]], 10);
    const chuteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.24 * S, 0.018 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drum = markNamedPart(makeMesh(`flak_ammo_drum_${tag}`, drumGeo, matTrim));
        drum.position.set(sgn * (L.cheekX + 0.20 * S), L.deckH + 0.36 * S, -0.10 * S);
        turretYawPivot.add(drum);

        const cap = makeMesh(`flak_ammo_drum_hub_${tag}`, drumCapGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cheekX + 0.20 * S + L.drumW * 0.48), L.deckH + 0.36 * S, -0.10 * S);
        turretYawPivot.add(cap);

        const chute = makeMesh(`flak_ammo_chute_${tag}`, chuteGeo, matBrass);
        chute.position.set(sgn * (L.cheekX + 0.10 * S), L.deckH + 0.54 * S, -0.02 * S);
        chute.rotation.z = sgn * 0.32;
        turretYawPivot.add(chute);
    }
    drumGeo.dispose(); drumCapGeo.dispose(); chuteGeo.dispose();

    // Hero Asymmetry #1: Left-side armored optical rangefinder & targeting pod
    const opticsPod = markNamedPart(makeMesh('flak_optics_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.30 * S, 0.38 * S, 0.032 * S, 2, 2.5)), matTrim));
    opticsPod.position.set(0.56 * S, L.deckH + 0.78 * S, -0.34 * S);
    turretYawPivot.add(opticsPod);
    makeStrutBetween('flak_optics_neck', [0.46 * S, L.deckH + 0.54 * S, -0.34 * S], [0.54 * S, L.deckH + 0.68 * S, -0.34 * S], 0.055 * S, matSteel, { parent: turretYawPivot, embed: 0.03 * S });

    const lensRimGeo = makeLatheProfile([[0.052 * S, 0], [0.072 * S, 0], [0.072 * S, 0.08 * S], [0.052 * S, 0.08 * S]], 12);
    lensRimGeo.rotateX(Math.PI * 0.5);
    const lensGlassGeo = new THREE.SphereGeometry(0.052 * S, 10, 8);
    const lensRim = makeMesh('flak_optics_rim', lensRimGeo, matBrass);
    lensRim.position.set(0.56 * S, L.deckH + 0.80 * S, -0.16 * S);
    const lensGlass = makeMesh('flak_optics_lens', lensGlassGeo, matGlass, false);
    lensGlass.position.set(0.56 * S, L.deckH + 0.80 * S, -0.11 * S);
    lensGlass.scale.set(1, 1, 0.45);
    const reticleGlow = makeMesh('flak_optics_reticle', new THREE.SphereGeometry(0.034 * S, 8, 6), matGlow, false);
    reticleGlow.position.set(0.56 * S, L.deckH + 0.80 * S, -0.14 * S);
    turretYawPivot.add(lensRim, lensGlass, reticleGlow);
    lensRimGeo.dispose(); lensGlassGeo.dispose();

    // Hero Asymmetry #2: Right-rear spinning fire-control radar dish (toggled by hasRadarDish)
    if (hasRadarDish) {
        const mastX = -0.44 * S, mastZ = -0.58 * S, mastBaseY = L.deckH + 0.62 * S;
        const mastPed = makeMesh('flak_radar_mast', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.072 * S, 0.44 * S], [0.092 * S, 0.48 * S], [0, 0.48 * S]], 10), matTrim);
        mastPed.position.set(mastX, mastBaseY - 0.04 * S, mastZ);
        turretYawPivot.add(mastPed);

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [mastX, mastBaseY + 0.50 * S, mastZ], {
            role: 'radar_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const radarBox = makeMesh('flak_radar_gearbox', makeRoundedBox(0.18 * S, 0.14 * S, 0.18 * S, 0.025 * S, 2, 2.5), matArmor);
        rotorPivot.add(radarBox);

        const dishBar = markNamedPart(makeMesh('flak_radar_array_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.rDish * 2.1, 0.16 * S, 0.08 * S, 0.022 * S, 2, 2.4)), matRadar));
        dishBar.position.set(0, 0.12 * S, 0.04 * S);
        rotorPivot.add(dishBar);

        const dishRibGeo = makeRoundedBox(0.03 * S, 0.22 * S, 0.095 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-0.26 * S, 0, 0.26 * S]) {
            const dr = makeMesh(`flak_radar_rib_${sx < 0 ? 'r' : sx > 0 ? 'l' : 'c'}`, dishRibGeo, matTrim);
            dr.position.set(sx, 0.12 * S, 0.04 * S);
            rotorPivot.add(dr);
        }
        dishRibGeo.dispose();

        const beaconDome = makeMesh('flak_radar_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
        beaconDome.position.set(0, 0.24 * S, 0.04 * S);
        rotorPivot.add(beaconDome);
    }

    // ---- 3. Elevated Anti-Air Barrel Pitch & Prismatic Recoil Assembly ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionY, L.trunnionZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 8] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [-0.36, 0, 0] });

    const cradleMesh = markNamedPart(makeMesh('flak_gun_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.34 * S, 0.72 * S, 0.036 * S, 2, 2.45)), matTrim));
    cradleMesh.position.set(0, 0, -0.02 * S);
    barrelPitchOffset.add(cradleMesh);

    // Coupled hydraulic elevation pistons bridging turntable deck to gun cradle
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `flak_elev_piston_${tag}`,
            turretYawPivot, [sgn * 0.26 * S, L.deckH + 0.04 * S, 0.38 * S],
            barrelPitchOffset, [sgn * 0.26 * S, -0.14 * S, 0.22 * S],
            [0.042 * S, 0.024 * S],
            { cylinder: matTrim, rod: matSteel },
            { embed: 0.02 * S, maxStrokeRatio: 1.55 }
        );
    }

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, 1]
    }));

    const breechBlock = markNamedPart(makeMesh('flak_breech_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.42 * S, 0.56 * S, 0.032 * S, 2, 2.5)), matArmor));
    breechBlock.position.set(0, 0.04 * S, -0.14 * S);
    recoilPivot.add(breechBlock);

    const sightRingGeo = new THREE.TorusGeometry(0.085 * S, 0.012 * S, 8, 16);
    const sightRing = makeMesh('flak_iron_sight_ring', sightRingGeo, matBrass);
    sightRing.position.set(0, 0.34 * S, 0.06 * S);
    recoilPivot.add(sightRing);
    sightRingGeo.dispose();
    makeStrutBetween('flak_iron_sight_post', [0, 0.22 * S, 0.06 * S], [0, 0.26 * S, 0.06 * S], 0.016 * S, matBrass, { parent: recoilPivot, embed: 0.015 * S });

    // Watertight stepped flak barrel lathe profile rotated +PI/2 on X so +Y maps to +Z
    const barrelPts = [
        [0, 0],
        [L.rBarrelBase * 1.38, 0],
        [L.rBarrelBase * 1.38, 0.38 * S],
        [L.rBarrelBase * 1.10, 0.44 * S],
        [L.rBarrelBase, 0.46 * S],
        [L.rBarrelTip * 1.14, L.barrelLen - 0.24 * S],
        [L.rBarrelTip * 1.36, L.barrelLen - 0.20 * S],
        [L.rBarrelTip * 1.36, L.barrelLen - 0.14 * S],
        [L.rBarrelTip, L.barrelLen - 0.12 * S],
        [L.rBarrelTip * 1.65, L.barrelLen],
        [L.rBarrelTip * 1.55, L.barrelLen + 0.03 * S],
        [0, L.barrelLen + 0.03 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelPts, 14);
    barrelGeo.rotateX(Math.PI * 0.5);

    const collarGeo = makeLatheProfile([[0, 0], [L.rBarrelBase * 1.48, 0], [L.rBarrelBase * 1.48, 0.09 * S], [0, 0.09 * S]], 12);
    collarGeo.rotateX(Math.PI * 0.5);

    const barrelOffsets = L.isQuad
        ? [[-0.17 * S, 0.14 * S], [0.17 * S, 0.14 * S], [-0.17 * S, -0.08 * S], [0.17 * S, -0.08 * S]]
        : [[-0.17 * S, 0.04 * S], [0.17 * S, 0.04 * S]];

    for (let i = 0; i < barrelOffsets.length; i++) {
        const [bx, by] = barrelOffsets[i];
        const barrel = markNamedPart(makeMesh(`flak_barrel_${i + 1}`, barrelGeo, matSteel));
        barrel.position.set(bx, by, 0.12 * S);
        recoilPivot.add(barrel);

        const jacket = makeMesh(`flak_cooling_collar_${i + 1}`, collarGeo, matBrass);
        jacket.position.set(bx, by, 0.46 * S);
        recoilPivot.add(jacket);
    }
    barrelGeo.dispose(); collarGeo.dispose();

    const clampH = L.isQuad ? 0.36 * S : 0.16 * S;
    const clampY = L.isQuad ? 0.03 * S : 0.04 * S;
    const barrelClamp = markNamedPart(makeMesh('flak_barrel_stabilizer_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, clampH, 0.14 * S, 0.022 * S, 2, 2.5)), matTrim));
    barrelClamp.position.set(0, clampY, 0.96 * S);
    recoilPivot.add(barrelClamp);

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0.04 * S, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretYawPivot, [0, L.deckH + 0.68 * S, -0.64 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_flak_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_flak_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_flak_barrels', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}