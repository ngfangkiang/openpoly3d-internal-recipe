// Asset: artillery_defense_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot)
// Proportions: vinyl_chibi fortified bastion tower with 360-degree sweep clearance & tactical decals

export const meta = {
    id: 'artillery_defense_tower',
    name: 'Artillery Defense Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower_defense', 'artillery', 'turret', 'cannon', 'fortification', 'bastion', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bastion_steel', options: ['bastion_steel', 'olive_fortress', 'crimson_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.9, max: 2.9, step: 0.25 },
        barrelStyle: { type: 'select', group: 'structure', default: 'twin_howitzer', options: ['single_siege', 'twin_howitzer'] },
        hasRadarAndShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Twin Bastion Howitzer',
            values: { colorway: 'bastion_steel', accentColor: '', towerHeight: 2.4, barrelStyle: 'twin_howitzer', hasRadarAndShield: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Siege Pillbox',
            values: { colorway: 'olive_fortress', accentColor: '', towerHeight: 1.9, barrelStyle: 'single_siege', hasRadarAndShield: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Citadel Battery',
            values: { colorway: 'crimson_citadel', accentColor: '', towerHeight: 2.9, barrelStyle: 'twin_howitzer', hasRadarAndShield: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Artillery',
            values: { colorway: 'bastion_steel', accentColor: '#FF9E2C', towerHeight: 2.65, barrelStyle: 'twin_howitzer', hasRadarAndShield: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Shielded Heavy Cannon',
            values: { colorway: 'olive_fortress', accentColor: '#00E5FF', towerHeight: 2.15, barrelStyle: 'single_siege', hasRadarAndShield: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['missile_battery_tower', 'laser_prism_spire', 'fortified_barricade_wall', 'ammo_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        buildTelescopingPiston, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bastion_steel', 'olive_fortress', 'crimson_citadel'], 'bastion_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 1.9, 2.9, 2.4);
    const barrelStyle = pick(options.barrelStyle, ['single_siege', 'twin_howitzer'], 'twin_howitzer');
    const hasRadarAndShield = options.hasRadarAndShield !== undefined ? Boolean(options.hasRadarAndShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, barrelStyle, hasRadarAndShield, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        bastion_steel: { concrete: '#6F7782', armor: '#425062', trim: '#2E3744', brass: '#D4A24C', steel: '#B8C4D0', iron: '#343B44', glow: '#00E5FF' },
        olive_fortress: { concrete: '#787A70', armor: '#4E6346', trim: '#384634', brass: '#CFA049', steel: '#B4BEC6', iron: '#323834', glow: '#FF9E2C' },
        crimson_citadel: { concrete: '#6C6970', armor: '#8E353F', trim: '#3D3742', brass: '#DEB052', steel: '#C2CBD6', iron: '#35323A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.bastion_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.56 * S,
        plinthH: 0.28 * S,
        collarH: 0.14 * S,
        shaftW: 1.88 * S,
        shaftD: 1.88 * S,
        shaftH: towerHeight * S,
        shaftTaper: 0.84,
        corniceH: 0.22 * S,
        slewH: 0.16 * S,
        rSlew: 0.78 * S,
        turretW: 1.48 * S,
        turretH: 0.84 * S,
        turretD: 1.56 * S,
        trunnionLocalY: 0.44 * S,
        trunnionLocalZ: 0.34 * S,
        barrelLen: (barrelStyle === 'twin_howitzer' ? 1.52 : 1.72) * S,
        rBarrel: (barrelStyle === 'twin_howitzer' ? 0.115 : 0.165) * S,
        recoilStroke: 0.26 * S,
        rRadar: 0.24 * S
    });

    const shaftBaseY = L.plinthH + L.collarH - 0.02 * S;
    const shaftTopY = shaftBaseY + L.shaftH;
    const corniceTopY = shaftTopY + L.corniceH - 0.02 * S;
    const turretYawY = corniceTopY + L.slewH;
    const muzzleLocalZ = L.barrelLen + 0.22 * S;

    const matConcrete = makeMat('mat_tower_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_tower_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.44, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_tower_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.14, microKind: 'metal'
    });
    const matSteel = makeMat('mat_tower_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_tower_dark_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80
    });
    const matSlewGear = makeMat('mat_tower_slew_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_tower_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matEmblem = makeCanvasDecal('mat_tower_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.trim, primaryColor: pal.brass, accentColor: pal.armor });
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(w * 0.12, h * 0.72, w * 0.76, h * 0.18);
        ctx2d.fillStyle = pal.brass;
        for (let i = 0; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(w * (0.14 + i * 0.125), h * 0.90);
            ctx2d.lineTo(w * (0.20 + i * 0.125), h * 0.72);
            ctx2d.lineTo(w * (0.25 + i * 0.125), h * 0.72);
            ctx2d.lineTo(w * (0.19 + i * 0.125), h * 0.90);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.44, w * 0.74);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });

    const matRoofStencil = makeCanvasDecal('mat_tower_roof_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14); ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.moveTo(w * 0.14, h * 0.5); ctx2d.lineTo(w * 0.86, h * 0.5);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.12);
        ctx2d.lineTo(w * 0.58, h * 0.28);
        ctx2d.lineTo(w * 0.42, h * 0.28);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.44, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bastion_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_concrete) matByName.mat_tower_concrete.color.set(p.concrete);
        if (matByName.mat_tower_armor) matByName.mat_tower_armor.color.set(p.armor);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_slew_gear) matByName.mat_tower_slew_gear.color.set(p.brass);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.28);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
    });

    // 1. Octagonal Reinforced Concrete Plinth & Stepped Collar
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.04 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }));
    const plinth = markNamedPart(makeMesh('tower_plinth_base', plinthGeo, matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const collarPts = octPts.map(([x, z]) => [x * 0.84, z * 0.84]);
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarPts, L.collarH, 0.025 * S, { axis: 'y', cornerRadius: 0.05 * S, bevelSegments: 2 }));
    const plinthCollar = makeMesh('tower_plinth_collar', collarGeo, matTrim);
    plinthCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthCollar);
    collarGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.52 * S, 0.42 * S, 0.035 * S, 2, 2.5, 0.74));
    const boltGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.038 * S], [0.035 * S, 0.052 * S], [0, 0.052 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const bx = Math.cos(ang) * 1.12 * S;
        const bz = Math.sin(ang) * 1.12 * S;
        const but = makeMesh(`tower_buttress_${i + 1}`, buttressGeo, matConcrete);
        but.position.set(bx, L.plinthH + 0.24 * S, bz);
        but.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(but);

        const bolt = makeMesh(`tower_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * 1.32 * S, L.plinthH - 0.005 * S, Math.sin(ang) * 1.32 * S);
        animGroup.add(bolt);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    // 2. Tapered Fortified Bastion Tower Shaft & Armor Ribs
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.09 * S, 2, 2.45, L.shaftTaper));
    const towerShaft = markNamedPart(makeMesh('tower_bastion_shaft', shaftGeo, matConcrete));
    towerShaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(towerShaft);
    shaftGeo.dispose();

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.shaftH * 0.96, 0.24 * S, 0.035 * S, 2, 2.5, 0.88));
    const taperMid = 1 - (1 - L.shaftTaper) * 0.5;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`tower_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matArmor);
            pil.position.set(sx * (L.shaftW * 0.45 * taperMid), shaftBaseY + L.shaftH * 0.49, sz * (L.shaftD * 0.45 * taperMid));
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    const bandY = shaftBaseY + L.shaftH * 0.62;
    const bandTaper = 1 - (1 - L.shaftTaper) * 0.62;
    const midBand = makeMesh('tower_armor_belt', makeRoundedBox(L.shaftW * bandTaper + 0.14 * S, 0.20 * S, L.shaftD * bandTaper + 0.14 * S, 0.035 * S, 2, 2.5), matTrim);
    midBand.position.set(0, bandY, 0);
    animGroup.add(midBand);

    const topW = L.shaftW * L.shaftTaper;
    const cornice = markNamedPart(makeMesh('tower_top_cornice', bakeConvexEdgeHighlight(makeRoundedBox(topW + 0.28 * S, L.corniceH, topW + 0.28 * S, 0.045 * S, 2, 2.5, 1.08)), matArmor));
    cornice.position.set(0, shaftTopY + L.corniceH * 0.5 - 0.02 * S, 0);
    animGroup.add(cornice);

    // Front Recessed Blast Hatch (mounted strictly proud of tapered shaft + insideRecess decal)
    const hatchMesh = markNamedPart(makeMesh('tower_access_hatch', makeRecessedPanel(0.76 * S, 0.96 * S, 0.18 * S, 0.08 * S, 0.09 * S, 0.02 * S), matTrim));
    mountOnBounds(hatchMesh, towerShaft, '+z', 0.015 * S, [0, -L.shaftH * 0.18, 0], animGroup);
    mountSurfaceDecal('tower_hatch_emblem', hatchMesh, matEmblem, [0.54 * S, 0.72 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.09 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Back-3/4 Detail: Recessed Exhaust Louver + Twin Vertical Pressure Conduits
    const exhaustBox = makeMesh('tower_rear_exhaust', makeRecessedPanel(0.84 * S, 0.62 * S, 0.16 * S, 0.07 * S, 0.08 * S, 0.018 * S, { upAxis: '-z' }), matIron);
    mountOnBounds(exhaustBox, towerShaft, '-z', 0.015 * S, [0, L.shaftH * 0.04, 0], animGroup);
    const slatGeo = makeRoundedBox(0.66 * S, 0.055 * S, 0.09 * S, 0.01 * S, 1, 2.6);
    for (let s = 0; s < 3; s++) {
        const slat = makeMesh(`tower_exhaust_slat_${s + 1}`, slatGeo, matSteel);
        slat.position.set(0, exhaustBox.position.y - 0.14 * S + s * 0.14 * S, exhaustBox.position.z - 0.03 * S);
        slat.rotation.x = 0.32;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const rearZ = -(L.shaftD * 0.5 * 0.92 + 0.04 * S);
    for (const sx of [-1, 1]) {
        const pipeGeo = makeTaperedTube([
            [sx * 0.54 * S, L.plinthH + 0.04 * S, rearZ - 0.06 * S],
            [sx * 0.54 * S, shaftBaseY + L.shaftH * 0.78, rearZ + 0.08 * S],
            [sx * 0.44 * S, shaftBaseY + L.shaftH * 0.84, rearZ + 0.24 * S]
        ], 0.052 * S, 10, 8);
        animGroup.add(makeMesh(`tower_rear_pipe_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matIron));
        pipeGeo.dispose();
    }

    // Hero Asymmetric Static Ancillaries (strictly below turretYawY - 0.15*S & clamped inside plinth)
    const transBox = markNamedPart(makeMesh('tower_power_transformer', makeRecessedPanel(0.28 * S, 0.66 * S, 0.58 * S, 0.05 * S, 0.06 * S, 0.018 * S, { upAxis: '-x' }), matArmor));
    mountOnBounds(transBox, towerShaft, '-x', 0.02 * S, [0, -L.shaftH * 0.22, 0.08 * S], animGroup);
    const finGeo = makeRoundedBox(0.08 * S, 0.05 * S, 0.44 * S, 0.01 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`tower_trans_fin_${f + 1}`, finGeo, matIron);
        fin.position.set(transBox.position.x - 0.11 * S, transBox.position.y - 0.16 * S + f * 0.16 * S, transBox.position.z);
        animGroup.add(fin);
    }
    finGeo.dispose();
    const conduitGeo = makeTaperedTube([
        [transBox.position.x, transBox.position.y + 0.28 * S, transBox.position.z],
        [transBox.position.x - 0.02 * S, transBox.position.y + 0.54 * S, transBox.position.z],
        [transBox.position.x + 0.20 * S, transBox.position.y + 0.58 * S, transBox.position.z]
    ], 0.042 * S, 8, 8);
    animGroup.add(makeMesh('tower_power_conduit', conduitGeo, matBrass));
    conduitGeo.dispose();

    // Left-flank steel maintenance ladder + grounded ammo crate (clamped inside plinth)
    const ladderX = L.shaftW * 0.5 * 0.94 + 0.06 * S;
    const ladderTopX = L.shaftW * 0.5 * L.shaftTaper + 0.08 * S;
    const ladderBotY = L.plinthH + 0.02 * S;
    const ladderTopY = shaftBaseY + L.shaftH * 0.74;
    for (const sz of [-1, 1]) {
        const lz = sz * 0.22 * S;
        makeStrutBetween(`tower_ladder_rail_${sz > 0 ? 'f' : 'b'}`, [ladderX, ladderBotY, lz], [ladderTopX, ladderTopY, lz], 0.026 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    }
    for (let r = 0; r < 5; r++) {
        const frac = (r + 0.6) / 5.4;
        const rx = ladderX + (ladderTopX - ladderX) * frac;
        const ry = ladderBotY + (ladderTopY - ladderBotY) * frac;
        makeStrutBetween(`tower_ladder_rung_${r + 1}`, [rx, ry, -0.22 * S], [rx, ry, 0.22 * S], 0.018 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
    }

    const ammoCrate = makeMesh('tower_plinth_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.28 * S, 0.46 * S, 0.025 * S, 1, 2.5)), matTrim);
    ammoCrate.position.set(0.84 * S, L.plinthH + 0.13 * S, 0.74 * S);
    ammoCrate.rotation.y = 0.28;
    animGroup.add(ammoCrate);

    // 3. Slew Bearing Ring & Rotating Turret Assembly
    const slewBaseGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.08, 0], [L.rSlew * 1.08, L.slewH * 0.55],
        [L.rSlew * 0.96, L.slewH], [0, L.slewH]
    ], 20);
    const slewBase = markNamedPart(makeMesh('tower_slew_ring_base', slewBaseGeo, matIron));
    slewBase.position.set(0, corniceTopY - 0.01 * S, 0);
    animGroup.add(slewBase);
    slewBaseGeo.dispose();

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, turretYawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGearGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rSlew * 0.92, -0.02 * S], [L.rSlew * 0.92, 0.09 * S], [0, 0.09 * S]
    ], 20);
    turretYawPivot.add(makeMesh('turret_slew_collar', slewGearGeo, matSlewGear));
    slewGearGeo.dispose();

    // Turret Armored Casemate & Rear Counterweight Bustle
    const casemateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.08 * S, 2, 2.45, 0.86));
    const turretCasemate = markNamedPart(makeMesh('turret_casemate_hull', casemateGeo, matArmor));
    turretCasemate.position.set(0, L.turretH * 0.5 + 0.05 * S, -0.06 * S);
    turretYawPivot.add(turretCasemate);
    casemateGeo.dispose();

    mountSurfaceDecal('turret_roof_stencil', turretCasemate, matRoofStencil, [0.76 * S, 0.76 * S], {
        face: '+y', shape: 'circle', offsetUV: [0, 0.06 * S], surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.80, L.turretH * 0.68, 0.54 * S, 0.05 * S, 2, 2.5, 0.92));
    const bustle = markNamedPart(makeMesh('turret_rear_bustle', bustleGeo, matTrim));
    bustle.position.set(0, L.turretH * 0.54 + 0.04 * S, -(L.turretD * 0.5 + 0.24 * S));
    turretYawPivot.add(bustle);
    bustleGeo.dispose();

    // Twin Trunnion Cheeks framing the gun breech
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.56 * S, 0.62 * S, 0.035 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`turret_trunnion_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
        cheek.position.set(sx * 0.54 * S, L.trunnionLocalY - 0.02 * S, L.trunnionLocalZ + 0.14 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    // Top Commander Hatch & Status Beacon
    const hatchCupolaGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.24 * S, 0.08 * S], [0.20 * S, 0.13 * S], [0, 0.13 * S]
    ], 14);
    const cupola = makeMesh('turret_commander_hatch', hatchCupolaGeo, matTrim);
    cupola.position.set(0.28 * S, L.turretH + 0.03 * S, -0.26 * S);
    turretYawPivot.add(cupola);
    hatchCupolaGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.06 * S], [0.065 * S, 0.09 * S], [0, 0.09 * S]], 12);
    const beaconBase = makeMesh('turret_beacon_base', beaconBaseGeo, matIron);
    beaconBase.position.set(-0.38 * S, L.turretH + 0.03 * S, -0.44 * S);
    const beaconDome = makeMesh('turret_status_beacon', new THREE.SphereGeometry(0.072 * S, 12, 8), matGlow, false);
    beaconDome.position.set(-0.38 * S, L.turretH + 0.14 * S, -0.44 * S);
    turretYawPivot.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // Asymmetric Left-Cheek Optical Rangefinder Pod (rotates with turret)
    const opticPod = markNamedPart(makeMesh('turret_rangefinder_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.30 * S, 0.44 * S, 0.04 * S, 2, 2.5)), matTrim));
    opticPod.position.set(L.turretW * 0.5 + 0.10 * S, L.turretH * 0.56, 0.16 * S);
    turretYawPivot.add(opticPod);
    const lensRingGeo = new THREE.TorusGeometry(0.085 * S, 0.018 * S, 8, 16);
    const lensRing = makeMesh('turret_optic_bezel', lensRingGeo, matBrass);
    lensRing.position.set(L.turretW * 0.5 + 0.10 * S, L.turretH * 0.56, 0.38 * S);
    const lensGlass = makeMesh('turret_optic_lens', new THREE.SphereGeometry(0.074 * S, 12, 8), matGlass, false);
    lensGlass.scale.set(1, 1, 0.42);
    lensGlass.position.set(L.turretW * 0.5 + 0.10 * S, L.turretH * 0.56, 0.37 * S);
    const opticCore = makeMesh('turret_optic_reticle', new THREE.SphereGeometry(0.032 * S, 8, 6), matGlow, false);
    opticCore.position.set(L.turretW * 0.5 + 0.10 * S, L.turretH * 0.56, 0.35 * S);
    turretYawPivot.add(lensRing, lensGlass, opticCore);
    lensRingGeo.dispose();

    // 4. Barrel Pitch & Recoil Mechanism
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-38, 10] }
    }));

    const breechBlock = markNamedPart(makeMesh('turret_breech_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.42 * S, 0.62 * S, 0.045 * S, 2, 2.5)), matIron));
    breechBlock.position.set(0, 0, 0.14 * S);
    barrelPitchPivot.add(breechBlock);

    // Coupled Hydraulic Elevation Pistons (turret_yaw_pivot -> barrel_pitch_pivot)
    for (const sx of [-1, 1]) {
        buildTelescopingPiston(
            `elev_piston_${sx > 0 ? 'l' : 'r'}`,
            turretYawPivot,
            [sx * 0.44 * S, 0.16 * S, 0.56 * S],
            barrelPitchPivot,
            [sx * 0.44 * S, -0.10 * S, 0.32 * S],
            [0.042 * S, 0.024 * S],
            { cylinder: matIron, rod: matSteel },
            { embed: 0.02 * S, maxStrokeRatio: 0.45 }
        );
    }

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelProfile = [
        [0, 0.18 * S],
        [L.rBarrel * 1.28, 0.18 * S],
        [L.rBarrel * 1.28, 0.56 * S],
        [L.rBarrel * 1.06, 0.62 * S],
        [L.rBarrel * 0.96, L.barrelLen * 0.86],
        [L.rBarrel * 1.22, L.barrelLen * 0.88],
        [L.rBarrel * 1.22, L.barrelLen],
        [L.rBarrel * 0.72, L.barrelLen],
        [L.rBarrel * 0.72, L.barrelLen - 0.12 * S],
        [0, L.barrelLen - 0.12 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 16);
    barrelGeo.rotateX(Math.PI * 0.5);

    const brakeGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.38, 0],
        [L.rBarrel * 1.44, 0.06 * S],
        [L.rBarrel * 1.44, 0.20 * S],
        [L.rBarrel * 1.16, 0.24 * S],
        [L.rBarrel * 0.78, 0.24 * S],
        [L.rBarrel * 0.78, 0.08 * S],
        [0, 0.08 * S]
    ], 14);
    brakeGeo.rotateX(Math.PI * 0.5);

    const bufferGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.68 * S], [0.036 * S, 0.72 * S], [0, 0.72 * S]], 10);
    bufferGeo.rotateX(Math.PI * 0.5);

    if (barrelStyle === 'twin_howitzer') {
        for (const sx of [-1, 1]) {
            const bx = sx * 0.20 * S;
            const bMesh = markNamedPart(makeMesh(`turret_cannon_barrel_${sx > 0 ? 'l' : 'r'}`, barrelGeo, matSteel));
            bMesh.position.set(bx, 0.03 * S, 0);
            const mBrake = makeMesh(`turret_muzzle_brake_${sx > 0 ? 'l' : 'r'}`, brakeGeo, matBrass);
            mBrake.position.set(bx, 0.03 * S, L.barrelLen - 0.04 * S);
            const rBuf = makeMesh(`turret_recoil_buffer_${sx > 0 ? 'l' : 'r'}`, bufferGeo, matIron);
            rBuf.position.set(bx, -0.14 * S, 0.22 * S);
            recoilPivot.add(bMesh, mBrake, rBuf);
        }
        const clampBar = makeMesh('turret_twin_barrel_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.14 * S, 0.20 * S, 0.025 * S, 1, 2.5)), matTrim);
        clampBar.position.set(0, 0.03 * S, L.barrelLen * 0.54);
        recoilPivot.add(clampBar);
    } else {
        const bMesh = markNamedPart(makeMesh('turret_siege_barrel', barrelGeo, matSteel));
        bMesh.position.set(0, 0.02 * S, 0);
        const mBrake = makeMesh('turret_siege_muzzle_brake', brakeGeo, matBrass);
        mBrake.position.set(0, 0.02 * S, L.barrelLen - 0.04 * S);
        recoilPivot.add(bMesh, mBrake);
        for (const sx of [-1, 1]) {
            const rBuf = makeMesh(`turret_recoil_buffer_${sx > 0 ? 'l' : 'r'}`, bufferGeo, matIron);
            rBuf.position.set(sx * 0.20 * S, -0.12 * S, 0.24 * S);
            recoilPivot.add(rBuf);
        }
    }
    barrelGeo.dispose();
    brakeGeo.dispose();
    bufferGeo.dispose();

    // 5. Optional Radar Scanner, Frontal Blast Mantlet & Side Ammo Hopper
    if (hasRadarAndShield) {
        const shieldMesh = markNamedPart(makeMesh('turret_blast_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.56 * S, 0.10 * S, 0.025 * S, 2, 2.5, 0.88)), matArmor));
        shieldMesh.position.set(0, 0.05 * S, 0.44 * S);
        shieldMesh.rotation.x = -0.18;
        barrelPitchPivot.add(shieldMesh);

        const shieldTrim = makeMesh('turret_mantlet_trim', makeRoundedBox(0.76 * S, 0.08 * S, 0.12 * S, 0.015 * S, 1, 2.5), matBrass);
        shieldTrim.position.set(0, 0.24 * S, 0.42 * S);
        shieldTrim.rotation.x = -0.18;
        barrelPitchPivot.add(shieldTrim);

        // Right-side brass shell hopper on turret casemate
        const hopper = markNamedPart(makeMesh('turret_ammo_hopper', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.40 * S, 0.56 * S, 0.035 * S, 2, 2.5)), matTrim));
        hopper.position.set(-(L.turretW * 0.5 + 0.12 * S), L.turretH * 0.48, -0.04 * S);
        turretYawPivot.add(hopper);
        const shellGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.14 * S], [0.022 * S, 0.20 * S], [0, 0.21 * S]], 8);
        for (let k = 0; k < 3; k++) {
            const shell = makeMesh(`turret_hopper_shell_${k + 1}`, shellGeo, matBrass);
            shell.position.set(-(L.turretW * 0.5 + 0.12 * S), L.turretH * 0.66, -0.18 * S + k * 0.14 * S);
            turretYawPivot.add(shell);
        }
        shellGeo.dispose();

        // Rotating Rangefinder Radar Dish on Turret Bustle
        const mast = makeMesh('turret_radar_mast', makeLatheProfile([[0, 0], [0.06 * S, 0], [0.045 * S, 0.34 * S], [0, 0.34 * S]], 10), matIron);
        mast.position.set(0.32 * S, L.turretH * 0.88, -(L.turretD * 0.5 + 0.24 * S));
        turretYawPivot.add(mast);

        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0.32 * S, L.turretH * 0.88 + 0.34 * S, -(L.turretD * 0.5 + 0.24 * S)], {
            role: 'radar_scanner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const dishGeo = makeLatheProfile([
            [0, 0], [L.rRadar * 0.45, 0.015 * S], [L.rRadar, 0.08 * S],
            [L.rRadar, 0.11 * S], [L.rRadar * 0.45, 0.045 * S], [0, 0.03 * S]
        ], 16);
        dishGeo.rotateX(Math.PI * 0.42);
        const dish = markNamedPart(makeMesh('turret_radar_dish', dishGeo, matSteel));
        dish.position.set(0, 0.06 * S, 0.04 * S);
        const feedHorn = makeMesh('turret_radar_feed', new THREE.SphereGeometry(0.038 * S, 8, 6), matGlow, false);
        feedHorn.position.set(0, 0.10 * S, 0.16 * S);
        radarPivot.add(dish, feedHorn);
        dishGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0.02 * S, muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.shaftD * 0.5 + 0.20 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, L.turretH + 0.08 * S, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_tower_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthH + L.collarH + L.shaftH + L.corniceH) * 0.5, 0],
        halfExtents: [L.rPlinth * 0.88, (L.plinthH + L.collarH + L.shaftH + L.corniceH) * 0.5, L.rPlinth * 0.88],
        layer: 'architecture'
    });
    addAutoCollider(turretCasemate, { name: 'col_turret_housing', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addCollider({
        name: 'col_turret_barrel',
        type: 'capsule',
        parentNode: barrelPitchPivot,
        center: [0, 0.02 * S, L.barrelLen * 0.55],
        radius: barrelStyle === 'twin_howitzer' ? 0.34 * S : 0.22 * S,
        height: L.barrelLen * 0.95,
        axis: 'z',
        layer: 'mechanism'
    });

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