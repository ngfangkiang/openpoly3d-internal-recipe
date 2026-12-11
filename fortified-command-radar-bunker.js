// Asset: fortified_command_radar_bunker | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'fortified_command_radar_bunker',
    name: 'Fortified Command Center Radar Bunker',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_radar', 'night_windows', 'equippable_sockets'],
    sceneTags: ['bunker', 'command_center', 'radar', 'rts', 'military', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'arctic_bastion', 'desert_command'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bunkerWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        radarDishStyle: { type: 'select', group: 'structure', default: 'parabolic_array', options: ['parabolic_array', 'dual_bar_scanner'] },
        hasCommTowerAndSandbags: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Command Bunker', values: { colorway: 'tactical_olive', accentColor: '', bunkerWidth: 4.6, radarDishStyle: 'parabolic_array', hasCommTowerAndSandbags: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forward Outpost Scanner', values: { colorway: 'tactical_olive', accentColor: '', bunkerWidth: 4.0, radarDishStyle: 'dual_bar_scanner', hasCommTowerAndSandbags: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Arctic Sector HQ', values: { colorway: 'arctic_bastion', accentColor: '', bunkerWidth: 5.2, radarDishStyle: 'parabolic_array', hasCommTowerAndSandbags: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Alert Radar HQ', values: { colorway: 'tactical_olive', accentColor: '#00E5FF', bunkerWidth: 4.6, radarDishStyle: 'dual_bar_scanner', hasCommTowerAndSandbags: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Heavy Bastion', values: { colorway: 'desert_command', accentColor: '#FF9E2C', bunkerWidth: 4.9, radarDishStyle: 'parabolic_array', hasCommTowerAndSandbags: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_aa_missile_turret', 'armored_supply_depot', 'modular_perimeter_blast_wall', 'mobile_radar_command_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        mountPivotAtLocal, makeOffsetGroup, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'arctic_bastion', 'desert_command'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bunkerWidth = clamp(options.bunkerWidth, 4.0, 5.2, 4.6);
    const radarDishStyle = pick(options.radarDishStyle, ['parabolic_array', 'dual_bar_scanner'], 'parabolic_array');
    const hasCommTowerAndSandbags = options.hasCommTowerAndSandbags !== undefined ? Boolean(options.hasCommTowerAndSandbags) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bunkerWidth, radarDishStyle, hasCommTowerAndSandbags, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: { concrete: '#7D848B', armor: '#4B5D4A', darkIron: '#333940', steel: '#B6C2CC', sandbag: '#B89E72', brass: '#D4A24C', glow: '#00E5FF', beacon: '#FF5A36' },
        arctic_bastion: { concrete: '#9DA7B2', armor: '#4D657A', darkIron: '#2F3844', steel: '#CCD6E0', sandbag: '#9BA5AE', brass: '#D4A954', glow: '#38F2FF', beacon: '#FF4F4F' },
        desert_command: { concrete: '#B7A78F', armor: '#8A7355', darkIron: '#3E3934', steel: '#C2BEB5', sandbag: '#CBB183', brass: '#D9A044', glow: '#FF9E2C', beacon: '#FF4D2E' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (bunkerWidth + 1.15) * S,
        plinthH: 0.26 * S,
        plinthD: 5.0 * S,
        curbH: 0.18 * S,
        wallW: bunkerWidth * S,
        wallH: 2.15 * S,
        wallD: 3.8 * S,
        wallTaper: 0.88,
        roofW: bunkerWidth * 0.90 * S,
        roofH: 0.24 * S,
        roofD: 3.8 * 0.90 * S,
        pedestalH: 0.52 * S,
        rPedestal: 0.68 * S,
        rDish: 0.88 * S,
        hasCommTowerAndSandbags
    });

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_bunker_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.54, metalness: 0.24, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matDarkIron = makeMat('mat_bunker_dark_iron', 'secondary_trim', {
        color: pal.darkIron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bunker_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matSandbag = makeMat('mat_bunker_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_bunker_glass', 'glass_clear', {
        color: '#2A4E66', roughness: 0.10, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matGlow = makeMat('mat_bunker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_bunker_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.16, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.50
    });
    registerMaterialEffect(matBeacon, { pulseHz: 1.2, pulseAmpRange: [0.65, 1.55] });

    const plaqueMat = makeCanvasDecal('mat_bunker_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B3138';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        const stripeW = 36;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 54);
            ctx2d.lineTo(sx + stripeW, h - 54);
            ctx2d.lineTo(sx + stripeW - 36, h);
            ctx2d.lineTo(sx - 36, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#9BA7B4';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 78);
        ctx2d.fillStyle = '#E8EEF2';
        ctx2d.font = 'bold 84px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CMD-04', w * 0.5, h * 0.36, w - 72);
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('RADAR BUNKER', w * 0.5, h * 0.62, w - 80);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.22, transparent: false });

    const scopeMat = makeCanvasDecal('mat_bunker_scope', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1D26';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.40;
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 5;
        for (const rFrac of [0.33, 0.66, 1.0]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad * rFrac, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(cx - rad, cy); ctx2d.lineTo(cx + rad, cy);
        ctx2d.moveTo(cx, cy - rad); ctx2d.lineTo(cx, cy + rad);
        ctx2d.stroke();
        ctx2d.fillStyle = 'rgba(0, 229, 255, 0.26)';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, rad, -0.9, -0.2);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FF9E2C';
        for (const [bx, by] of [[0.24, -0.18], [-0.28, 0.16], [0.10, 0.26]]) {
            ctx2d.beginPath();
            ctx2d.arc(cx + bx * w, cy + by * h, 10, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 256, height: 256, roughness: 0.18, metalness: 0.12, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const dishBadgeMat = makeCanvasDecal('mat_dish_badge', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.fillStyle = '#2F363E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF2';
        ctx2d.font = 'bold 72px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('04', cx, cy, w * 0.62);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.24, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_armor) matByName.mat_bunker_armor.color.set(p.armor);
        if (matByName.mat_bunker_dark_iron) matByName.mat_bunker_dark_iron.color.set(p.darkIron);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_sandbag) matByName.mat_bunker_sandbag.color.set(p.sandbag);
        if (matByName.mat_bunker_brass) matByName.mat_bunker_brass.color.set(p.brass);
        if (matByName.mat_bunker_glass) {
            setDayEmissive(matByName.mat_bunker_glass, g, 0.22);
            setNightEmissive(matByName.mat_bunker_glass, g, 1.25);
        }
        if (matByName.mat_bunker_glow) {
            matByName.mat_bunker_glow.color.set(g);
            setDayEmissive(matByName.mat_bunker_glow, g, 0.35);
            setNightEmissive(matByName.mat_bunker_glow, g, 1.55);
        }
        if (matByName.mat_bunker_scope) {
            setDayEmissive(matByName.mat_bunker_scope, g, 0.35);
            setNightEmissive(matByName.mat_bunker_scope, g, 1.15);
        }
        if (matByName.mat_bunker_beacon) {
            matByName.mat_bunker_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_bunker_beacon, p.beacon, 0.30);
            setNightEmissive(matByName.mat_bunker_beacon, p.beacon, 1.50);
        }
    });

    // 1. Foundation Plinth & Stepped Curb
    const plinth = markNamedPart(makeMesh('bunker_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.35), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const curb = makeMesh('bunker_foundation_curb', makeRoundedBox(L.wallW + 0.36 * S, L.curbH, L.wallD + 0.36 * S, 0.06 * S, 2, 2.4), matDarkIron);
    curb.position.set(0, L.plinthH + L.curbH * 0.5 - 0.015 * S, 0);
    animGroup.add(curb);

    // 2. Main Fortified Bunker Hull & Corner Buttresses
    const wallBaseY = L.plinthH + L.curbH - 0.04 * S;
    const hull = markNamedPart(makeMesh('bunker_main_hull', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.14 * S, 2, 2.35, L.wallTaper), matConcrete));
    hull.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(hull);

    const armorBelt = makeMesh('bunker_armor_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * 0.985, 0.54 * S, L.wallD * 0.985, 0.08 * S, 2, 2.4, 0.96)), matArmor);
    armorBelt.position.set(0, wallBaseY + L.wallH * 0.72, 0);
    animGroup.add(armorBelt);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, L.wallH + 0.08 * S, 0.76 * S, 0.09 * S, 2, 2.4, 0.78));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bt = makeMesh(`bunker_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matConcrete);
            bt.position.set(sx * (L.wallW * 0.45), wallBaseY + (L.wallH + 0.08 * S) * 0.5 - 0.02 * S, sz * (L.wallD * 0.44));
            animGroup.add(bt);
        }
    }
    buttressGeo.dispose();

    // 3. Armored Roof Deck & Stepped Parapet Blocks
    const roofBaseY = wallBaseY + L.wallH - 0.04 * S;
    const roofTopY = roofBaseY + L.roofH;
    const roofDeck = markNamedPart(makeMesh('bunker_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.07 * S, 2, 2.4)), matArmor));
    roofDeck.position.set(0, roofBaseY + L.roofH * 0.5, 0);
    animGroup.add(roofDeck);

    const paraH = 0.24 * S;
    const paraFBGeo = makeRoundedBox(L.roofW * 0.66, paraH, 0.22 * S, 0.04 * S, 2, 2.45);
    const paraLRGeo = makeRoundedBox(0.22 * S, paraH, L.roofD * 0.62, 0.04 * S, 2, 2.45);
    for (const sz of [-1, 1]) {
        const pfb = makeMesh(`roof_parapet_${sz > 0 ? 'f' : 'b'}`, paraFBGeo, matConcrete);
        pfb.position.set(0, roofTopY + paraH * 0.5 - 0.02 * S, sz * (L.roofD * 0.44));
        animGroup.add(pfb);
    }
    for (const sx of [-1, 1]) {
        const plr = makeMesh(`roof_parapet_${sx > 0 ? 'l' : 'r'}`, paraLRGeo, matConcrete);
        plr.position.set(sx * (L.roofW * 0.44), roofTopY + paraH * 0.5 - 0.02 * S, 0);
        animGroup.add(plr);
    }
    paraFBGeo.dispose(); paraLRGeo.dispose();

    const beaconGeo = makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.04 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bBase = makeMesh(`roof_beacon_base_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, beaconGeo, matDarkIron);
            bBase.position.set(sx * (L.roofW * 0.42), roofTopY + 0.06 * S, sz * (L.roofD * 0.42));
            const bLamp = makeMesh(`roof_beacon_lamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.10 * S, 0.10 * S, 0.10 * S, 0.03 * S, 1, 2.4), matBeacon, false);
            bLamp.position.set(sx * (L.roofW * 0.42), roofTopY + 0.16 * S, sz * (L.roofD * 0.42));
            animGroup.add(bBase, bLamp);
        }
    }
    beaconGeo.dispose();

    // 4. Front Hero Facade (+Z): Blast Door Vestibule, Ramp, Observation Slit & Plaque
    const doorW = 1.38 * S, doorH = 1.46 * S, doorD = 0.36 * S;
    const doorFrame = markNamedPart(makeMesh('bunker_blast_vestibule', makeRecessedPanel(doorW, doorH, doorD, 0.14 * S, 0.20 * S, 0.025 * S), matDarkIron));
    doorFrame.position.set(0, wallBaseY + doorH * 0.5 + 0.02 * S, L.wallD * 0.5 + 0.14 * S);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('bunker_blast_door_leaf', bakeConvexEdgeHighlight(makeRoundedBox(doorW - 0.30 * S, doorH - 0.28 * S, 0.08 * S, 0.02 * S, 2, 2.4)), matArmor);
    doorLeaf.position.set(0, wallBaseY + doorH * 0.5 + 0.02 * S, L.wallD * 0.5 + 0.16 * S);
    animGroup.add(doorLeaf);

    const wheelPts = [[0, -0.02 * S], [0.16 * S, -0.02 * S], [0.16 * S, 0.04 * S], [0.11 * S, 0.04 * S], [0.11 * S, 0.01 * S], [0, 0.01 * S]];
    const doorWheel = makeMesh('bunker_blast_wheel', makeLatheProfile(wheelPts, 12), matBrass);
    doorWheel.rotation.x = Math.PI * 0.5;
    doorWheel.position.set(0.18 * S, wallBaseY + doorH * 0.48, L.wallD * 0.5 + 0.23 * S);
    animGroup.add(doorWheel);

    const doorHood = makeMesh('bunker_door_hood', bakeConvexEdgeHighlight(makeRoundedBox(doorW + 0.28 * S, 0.22 * S, 0.54 * S, 0.04 * S, 2, 2.4)), matSteel);
    doorHood.position.set(0, wallBaseY + doorH + 0.10 * S, L.wallD * 0.5 + 0.18 * S);
    animGroup.add(doorHood);

    const entryRamp = makeMesh('bunker_entry_ramp', makeRoundedBox(doorW + 0.12 * S, 0.14 * S, 0.44 * S, 0.03 * S, 2, 2.4, 0.92), matConcrete);
    entryRamp.position.set(0, L.plinthH + 0.055 * S, L.wallD * 0.5 + 0.34 * S);
    animGroup.add(entryRamp);

    const obsY = wallBaseY + 1.84 * S;
    const obsWallZ = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * ((obsY - 0.22 * S - wallBaseY) / L.wallH));
    const obsFrame = markNamedPart(makeMesh('bunker_obs_slit', makeRecessedPanel(1.76 * S, 0.42 * S, 0.30 * S, 0.08 * S, 0.16 * S, 0.02 * S), matDarkIron));
    obsFrame.position.set(0, obsY, obsWallZ + 0.12 * S);
    animGroup.add(obsFrame);

    const obsGlass = makeMesh('bunker_obs_glass', makeRoundedBox(1.56 * S, 0.24 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlass, false);
    obsGlass.position.set(0, obsY, obsWallZ + 0.16 * S);
    animGroup.add(obsGlass);

    const mullionGeo = makeRoundedBox(0.06 * S, 0.30 * S, 0.07 * S, 0.015 * S, 1, 2.5);
    for (const mx of [-0.46 * S, 0, 0.46 * S]) {
        const m = makeMesh(`obs_mullion_${mx < 0 ? 'r' : mx > 0 ? 'l' : 'c'}`, mullionGeo, matSteel);
        m.position.set(mx, obsY, obsWallZ + 0.21 * S);
        animGroup.add(m);
    }
    mullionGeo.dispose();

    const plaquePlate = makeMesh('bunker_plaque_plate', makeRoundedBox(0.92 * S, 0.46 * S, 0.08 * S, 0.02 * S, 1, 2.5), matDarkIron);
    plaquePlate.position.set(0, wallBaseY + doorH + 0.10 * S, L.wallD * 0.5 + 0.44 * S);
    animGroup.add(plaquePlate);
    mountSurfaceDecal('bunker_sector_plaque', plaquePlate, plaqueMat, [0.84 * S, 0.40 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 5. Rear (-Z) & Side Flanks (±X) 4-View Details
    const rearWallZ = -(L.wallD * 0.5 * 0.94);
    const exhaustBay = markNamedPart(makeMesh('bunker_rear_exhaust_bay', makeRecessedPanel(1.64 * S, 1.06 * S, 0.32 * S, 0.12 * S, 0.18 * S, 0.02 * S), matDarkIron));
    exhaustBay.rotation.y = Math.PI;
    exhaustBay.position.set(-0.35 * S, wallBaseY + 0.92 * S, rearWallZ - 0.10 * S);
    animGroup.add(exhaustBay);

    const louverGeo = makeRoundedBox(1.36 * S, 0.07 * S, 0.10 * S, 0.015 * S, 1, 2.5);
    for (let li = 0; li < 4; li++) {
        const lv = makeMesh(`rear_louver_${li + 1}`, louverGeo, matSteel);
        lv.position.set(-0.35 * S, wallBaseY + 0.62 * S + li * 0.20 * S, rearWallZ - 0.18 * S);
        lv.rotation.x = 0.28;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    const genCabinet = makeMesh('bunker_rear_generator', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 1.12 * S, 0.52 * S, 0.05 * S, 2, 2.4)), matArmor);
    genCabinet.position.set(1.05 * S, wallBaseY + 0.56 * S, -(L.wallD * 0.5) - 0.18 * S);
    animGroup.add(genCabinet);

    const stackPts = [[0, 0], [0.11 * S, 0], [0.11 * S, 0.88 * S], [0.14 * S, 0.94 * S], [0.14 * S, 1.02 * S], [0, 1.02 * S]];
    const stackGeo = makeLatheProfile(stackPts, 10);
    for (const [si, sx] of [[1, 0.84 * S], [2, 1.24 * S]]) {
        const st = makeMesh(`rear_exhaust_stack_${si}`, stackGeo, matDarkIron);
        st.position.set(sx, wallBaseY + 1.06 * S, -(L.wallD * 0.5) - 0.20 * S);
        animGroup.add(st);
    }
    stackGeo.dispose();

    const conduitGeo = makeTaperedTube([[0.58 * S, wallBaseY + 0.45 * S, -(L.wallD * 0.5) - 0.18 * S], [0.22 * S, wallBaseY + 0.45 * S, -(L.wallD * 0.5) - 0.28 * S], [-0.15 * S, wallBaseY + 0.45 * S, -(L.wallD * 0.5) - 0.08 * S]], 0.06 * S, 10, 8);
    animGroup.add(makeMesh('rear_power_conduit', conduitGeo, matBrass));

    // Right Flank (+X): Tactical Diagnostic Terminal with glowing radar scope UI
    const sideWallX = L.wallW * 0.5 * 0.94;
    const termBox = markNamedPart(makeMesh('bunker_side_terminal', makeRecessedPanel(0.28 * S, 0.86 * S, 0.92 * S, 0.08 * S, 0.12 * S, 0.02 * S, { upAxis: '+x' }), matDarkIron));
    termBox.position.set(sideWallX + 0.08 * S, wallBaseY + 0.96 * S, 0.15 * S);
    animGroup.add(termBox);
    mountSurfaceDecal('bunker_radar_scope_ui', termBox, scopeMat, [0.68 * S, 0.64 * S], { face: '+x', insideRecess: true, recessDepth: 0.10 * S, surfaceOffset: 0.008 * S, parent: animGroup });

    // Left Flank (-X): Roof Access Ladder & Armored Firing Slit
    const ladderX = -(L.wallW * 0.5) - 0.10 * S;
    for (const lz of [-0.22 * S, 0.22 * S]) {
        makeStrutBetween(`ladder_rail_${lz > 0 ? 'f' : 'b'}`, [ladderX, L.plinthH, lz], [ladderX + 0.22 * S, roofTopY + 0.08 * S, lz], 0.032 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
    }
    for (let ri = 0; ri < 6; ri++) {
        const frac = (ri + 0.5) / 6;
        const ry = L.plinthH + 0.16 * S + frac * (roofTopY - L.plinthH - 0.12 * S);
        const rx = ladderX + frac * 0.22 * S;
        makeStrutBetween(`ladder_rung_${ri + 1}`, [rx, ry, -0.22 * S], [rx, ry, 0.22 * S], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    }

    // Roof Top-Down Details (HVAC Unit & Access Hatch)
    const roofHatch = makeMesh('roof_access_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.14 * S, 0.76 * S, 0.04 * S, 2, 2.4)), matDarkIron);
    roofHatch.position.set(-L.roofW * 0.30, roofTopY + 0.06 * S, 0.45 * S);
    animGroup.add(roofHatch);

    const roofHvac = makeMesh('roof_hvac_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.32 * S, 0.66 * S, 0.05 * S, 2, 2.4)), matSteel);
    roofHvac.position.set(L.roofW * 0.30, roofTopY + 0.14 * S, -0.55 * S);
    animGroup.add(roofHvac);

    // 6. 360° Rotary Radar Pedestal & Rig (rotary_mechanism)
    const pedestalBaseY = roofTopY - 0.03 * S;
    const pedPts = [
        [0, 0],
        [L.rPedestal * 1.12, 0],
        [L.rPedestal * 1.06, L.pedestalH * 0.28],
        [L.rPedestal * 0.88, L.pedestalH * 0.38],
        [L.rPedestal * 0.84, L.pedestalH * 0.78],
        [L.rPedestal * 0.94, L.pedestalH * 0.84],
        [L.rPedestal * 0.94, L.pedestalH],
        [0, L.pedestalH]
    ];
    const pedestalMesh = markNamedPart(makeMesh('radar_pedestal_base', makeLatheProfile(pedPts, 16), matConcrete));
    pedestalMesh.position.set(0, pedestalBaseY, 0);
    animGroup.add(pedestalMesh);

    const slewRing = makeMesh('radar_slew_ring', makeLatheProfile([[0, 0], [L.rPedestal * 0.82, 0], [L.rPedestal * 0.82, 0.12 * S], [0, 0.12 * S]], 16), matBrass);
    slewRing.position.set(0, pedestalBaseY + L.pedestalH - 0.02 * S, 0);
    animGroup.add(slewRing);

    const yawPivotY = pedestalBaseY + L.pedestalH + 0.08 * S;
    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, yawPivotY, 0], {
        role: 'radar_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });

    const turretHousing = markNamedPart(makeMesh('radar_turret_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.42 * S, 1.02 * S, 0.08 * S, 2, 2.35)), matArmor));
    turretHousing.position.set(0, 0.21 * S, -0.06 * S);
    turretYawPivot.add(turretHousing);

    const counterWeight = makeMesh('radar_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.30 * S, 0.34 * S, 0.05 * S, 2, 2.4)), matDarkIron);
    counterWeight.position.set(0, 0.20 * S, -0.62 * S);
    turretYawPivot.add(counterWeight);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.46 * S, 0.38 * S, 0.03 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const ch = makeMesh(`radar_trunnion_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matSteel);
        ch.position.set(sx * 0.42 * S, 0.48 * S, 0.02 * S);
        turretYawPivot.add(ch);
    }
    cheekGeo.dispose();

    const radarPitchPivot = mountPivotAtLocal('radar_pitch_pivot', turretYawPivot, [0, 0.56 * S, 0.02 * S], {
        role: 'radar_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-30, 15] }
    });
    const radarPitchOffset = makeOffsetGroup(radarPitchPivot, 'radar_pitch_offset', { rot: [-0.22, 0, 0] });

    const pitchAxle = makeMesh('radar_pitch_axle', makeLatheProfile([[0, -0.50 * S], [0.09 * S, -0.50 * S], [0.09 * S, 0.50 * S], [0, 0.50 * S]], 12), matBrass);
    pitchAxle.rotation.z = Math.PI * 0.5;
    radarPitchOffset.add(pitchAxle);

    let muzzleLocalPos = [0, 0.24 * S, 0.86 * S];

    if (radarDishStyle === 'parabolic_array') {
        const dishHub = makeMesh('radar_dish_hub', makeLatheProfile([[0, -0.14 * S], [0.26 * S, -0.14 * S], [0.30 * S, 0.08 * S], [0, 0.08 * S]], 14), matDarkIron);
        dishHub.rotation.x = Math.PI * 0.5;
        dishHub.position.set(0, 0.14 * S, 0.12 * S);
        radarPitchOffset.add(dishHub);

        const dishPts = [
            [0, -0.04 * S],
            [L.rDish * 0.35, -0.02 * S],
            [L.rDish * 0.72, 0.08 * S],
            [L.rDish, 0.26 * S],
            [L.rDish - 0.04 * S, 0.29 * S],
            [L.rDish * 0.68, 0.13 * S],
            [L.rDish * 0.32, 0.04 * S],
            [0, 0.02 * S]
        ];
        const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', makeLatheProfile(dishPts, 20), matSteel));
        dishMesh.rotation.x = Math.PI * 0.5;
        dishMesh.position.set(0, 0.14 * S, 0.16 * S);
        radarPitchOffset.add(dishMesh);

        mountSurfaceDecal('radar_dish_back_badge', dishHub, dishBadgeMat, [0.36 * S, 0.36 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.008 * S, parent: radarPitchOffset });

        const feedHorn = makeMesh('radar_feed_horn', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.08 * S, 0.22 * S], [0.13 * S, 0.28 * S], [0, 0.28 * S]], 12), matBrass);
        feedHorn.rotation.x = Math.PI * 0.5;
        feedHorn.position.set(0, 0.14 * S, 0.56 * S);
        radarPitchOffset.add(feedHorn);

        const emitterTip = makeMesh('radar_emitter_core', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.04 }), matGlow, false);
        emitterTip.position.set(0, 0.14 * S, 0.86 * S);
        radarPitchOffset.add(emitterTip);

        for (let fi = 0; fi < 3; fi++) {
            const ang = (fi * Math.PI * 2) / 3 + Math.PI / 6;
            const px = Math.cos(ang) * L.rDish * 0.74;
            const py = 0.14 * S + Math.sin(ang) * L.rDish * 0.74;
            makeStrutBetween(`radar_feed_strut_${fi + 1}`, [px, py, 0.34 * S], [0, 0.14 * S, 0.70 * S], 0.024 * S, matDarkIron, { parent: radarPitchOffset, embed: 0.025 * S });
        }
        muzzleLocalPos = [0, 0.14 * S, 0.94 * S];
    } else {
        const barSpine = makeMesh('radar_scanner_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.38 * S, 0.28 * S, 0.04 * S, 2, 2.4)), matDarkIron);
        barSpine.position.set(0, 0.18 * S, 0.08 * S);
        radarPitchOffset.add(barSpine);

        const mainBar = markNamedPart(makeMesh('radar_waveguide_main', bakeConvexEdgeHighlight(makeRoundedBox(2.04 * S, 0.30 * S, 0.26 * S, 0.05 * S, 2, 2.35)), matSteel));
        mainBar.position.set(0, 0.24 * S, 0.24 * S);
        radarPitchOffset.add(mainBar);

        const glowStrip = makeMesh('radar_waveguide_strip', makeRoundedBox(1.80 * S, 0.09 * S, 0.04 * S, 0.015 * S, 1, 2.4), matGlow, false);
        glowStrip.position.set(0, 0.24 * S, 0.37 * S);
        radarPitchOffset.add(glowStrip);

        const iffBar = makeMesh('radar_iff_top_bar', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.4)), matBrass);
        iffBar.position.set(0, 0.54 * S, 0.22 * S);
        radarPitchOffset.add(iffBar);

        for (const sx of [-0.46 * S, 0.46 * S]) {
            makeStrutBetween(`iff_strut_${sx > 0 ? 'l' : 'r'}`, [sx, 0.36 * S, 0.22 * S], [sx, 0.50 * S, 0.22 * S], 0.028 * S, matDarkIron, { parent: radarPitchOffset, embed: 0.025 * S });
        }
        muzzleLocalPos = [0, 0.24 * S, 0.42 * S];
    }

    // 7. Hero Asymmetry: Comms Mast (Strict Outside 360° Sweep), Sandbags & Supply Crates
    if (hasCommTowerAndSandbags) {
        const mastX = -L.plinthW * 0.41;
        const mastZ = -L.plinthD * 0.38;
        const mastFoot = makeMesh('comm_mast_foot', makeRoundedBox(0.58 * S, 0.34 * S, 0.58 * S, 0.05 * S, 2, 2.4), matConcrete);
        mastFoot.position.set(mastX, L.plinthH + 0.15 * S, mastZ);
        animGroup.add(mastFoot);

        const mastH = 3.65 * S;
        const mastPole = markNamedPart(makeMesh('comm_mast_pole', makeLatheProfile([[0, 0], [0.10 * S, 0], [0.055 * S, mastH], [0, mastH]], 10), matSteel));
        mastPole.position.set(mastX, L.plinthH + 0.28 * S, mastZ);
        animGroup.add(mastPole);

        const crossArm = makeMesh('comm_mast_crossarm', makeRoundedBox(0.76 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.5), matDarkIron);
        crossArm.position.set(mastX, L.plinthH + mastH - 0.36 * S, mastZ);
        animGroup.add(crossArm);

        const drumGeo = makeLatheProfile([[0, -0.08 * S], [0.18 * S, -0.08 * S], [0.18 * S, 0.08 * S], [0, 0.08 * S]], 12);
        for (const sx of [-1, 1]) {
            const drum = makeMesh(`comm_drum_${sx > 0 ? 'l' : 'r'}`, drumGeo, matBrass);
            drum.rotation.x = Math.PI * 0.5;
            drum.position.set(mastX + sx * 0.32 * S, L.plinthH + mastH - 0.36 * S, mastZ + 0.10 * S);
            animGroup.add(drum);
        }
        drumGeo.dispose();

        const mastBeacon = makeMesh('comm_mast_beacon', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.04 }), matBeacon, false);
        mastBeacon.position.set(mastX, L.plinthH + mastH + 0.30 * S, mastZ);
        animGroup.add(mastBeacon);

        // Sandbag Barricades strictly clamped inside plinth apron
        const bagGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.55, scaleY: 0.62, scaleZ: 0.88 });
        const maxBagX = L.plinthW * 0.5 - 0.42 * S;
        const bagZ = L.plinthD * 0.5 - 0.36 * S;
        const bagSpecs = [
            [-Math.min(1.55 * S, maxBagX), 0], [-Math.min(1.05 * S, maxBagX), 0], [-Math.min(1.30 * S, maxBagX), 1],
            [Math.min(1.05 * S, maxBagX), 0], [Math.min(1.55 * S, maxBagX), 0], [Math.min(1.30 * S, maxBagX), 1]
        ];
        for (const [bi, [bx, tier]] of bagSpecs.entries()) {
            const bag = makeMesh(`bunker_sandbag_${bi + 1}`, bagGeo, matSandbag);
            bag.position.set(bx, L.plinthH + 0.11 * S + tier * 0.19 * S, bagZ - tier * 0.03 * S);
            bag.rotation.set((rand() - 0.5) * 0.07, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.07);
            animGroup.add(bag);
        }
        bagGeo.dispose();

        // Tactical Supply Crate on Front-Right Apron
        const crateX = Math.min(L.wallW * 0.40, L.plinthW * 0.5 - 0.48 * S);
        const crateZ = L.wallD * 0.5 + 0.24 * S;
        const crate = makeMesh('bunker_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.38 * S, 0.42 * S, 0.04 * S, 2, 2.4)), matArmor);
        crate.position.set(crateX, L.plinthH + 0.18 * S, crateZ);
        crate.rotation.y = -0.18;
        animGroup.add(crate);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.wallD * 0.5 + 0.38 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofTopY, L.roofD * 0.28], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', radarPitchOffset, muzzleLocalPos, [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });
    addSocket('port_a', animGroup, [0.78 * S, wallBaseY + 0.45 * S, -(L.wallD * 0.5) - 0.44 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [1.28 * S, wallBaseY + 0.45 * S, -(L.wallD * 0.5) - 0.44 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinth, { name: 'col_bunker_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hull, roofDeck], { name: 'col_bunker_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_radar_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}