// Asset: artisan_palette_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Stylized vinyl_chibi artist palette knife with cranked tang, interchangeable blade profiles & impasto paint dabs

export const meta = {
    id: 'artisan_palette_knife',
    name: 'Artisan Palette Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_melee', 'painting_tool', 'customizable_colorway'],
    sceneTags: ['palette_knife', 'painting', 'artist', 'atelier', 'tool', 'craft', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: {
            type: 'select',
            group: 'style',
            default: 'beech_atelier',
            options: ['beech_atelier', 'walnut_master', 'ebony_gilded']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        bladeLength: {
            type: 'number',
            group: 'proportion',
            default: 0.24,
            min: 0.18,
            max: 0.32,
            step: 0.02
        },
        bladeProfile: {
            type: 'select',
            group: 'structure',
            default: 'diamond_trowel',
            options: ['diamond_trowel', 'teardrop_spade', 'offset_chisel']
        },
        hasPaintDabs: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Atelier Trowel Knife',
            values: {
                woodFinish: 'beech_atelier',
                accentColor: '',
                bladeLength: 0.24,
                bladeProfile: 'diamond_trowel',
                hasPaintDabs: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Clean Detail Spade',
            values: {
                woodFinish: 'beech_atelier',
                accentColor: '',
                bladeLength: 0.18,
                bladeProfile: 'teardrop_spade',
                hasPaintDabs: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Master Impasto Trowel',
            values: {
                woodFinish: 'ebony_gilded',
                accentColor: '',
                bladeLength: 0.32,
                bladeProfile: 'diamond_trowel',
                hasPaintDabs: true,
                nightMode: false,
                scale: 1.2
            }
        },
        night_or_state: {
            label: 'Luminous Pigment Knife',
            values: {
                woodFinish: 'walnut_master',
                accentColor: '#00E5FF',
                bladeLength: 0.26,
                bladeProfile: 'teardrop_spade',
                hasPaintDabs: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Offset Chisel Scraper',
            values: {
                woodFinish: 'walnut_master',
                accentColor: '#FF9E2C',
                bladeLength: 0.22,
                bladeProfile: 'offset_chisel',
                hasPaintDabs: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'wooden_painter_palette',
        'atelier_paint_brush_set',
        'studio_tabletop_easel',
        'oil_paint_tube_rack'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferEquipmentRoleProfile,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['beech_atelier', 'walnut_master', 'ebony_gilded'], 'beech_atelier');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.18, 0.32, 0.24);
    const bladeProfile = pick(options.bladeProfile, ['diamond_trowel', 'teardrop_spade', 'offset_chisel'], 'diamond_trowel');
    const hasPaintDabs = options.hasPaintDabs !== undefined ? Boolean(options.hasPaintDabs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        woodFinish, accentColor, bladeLength, bladeProfile, hasPaintDabs, nightMode, scale: S
    });

    inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        rarity: woodFinish === 'ebony_gilded' ? 'legendary' : 'rare'
    });

    const PALETTES = {
        beech_atelier: {
            wood: '#B07B4B',
            brass: '#D4A24C',
            steel: '#CBD5E1',
            darkSteel: '#47505E',
            cord: '#6E4726',
            paintPrimary: '#E0485A',
            paintSecondary: '#F2B83B',
            paintTertiary: '#2F6FD6',
            glow: '#FF6B7A'
        },
        walnut_master: {
            wood: '#6E4726',
            brass: '#C9973E',
            steel: '#C4D0DC',
            darkSteel: '#3A414A',
            cord: '#4A2F1C',
            paintPrimary: '#2F81F7',
            paintSecondary: '#FF9E2C',
            paintTertiary: '#3FB950',
            glow: '#00E5FF'
        },
        ebony_gilded: {
            wood: '#332C28',
            brass: '#E6B84C',
            steel: '#DCE4EC',
            darkSteel: '#2B3038',
            cord: '#C93B4B',
            paintPrimary: '#FF3B6B',
            paintSecondary: '#FFCA3A',
            paintTertiary: '#7C4DFF',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[woodFinish] || PALETTES.beech_atelier;
    const paintPrimaryHex = resolveHex(accentColor, pal.paintPrimary);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        handleBotY: -0.142 * S,
        handleTopY: 0.102 * S,
        rHandleBelly: 0.031 * S,
        rHandleNeck: 0.021 * S,
        pommelTipY: -0.162 * S,
        rEyelet: 0.016 * S,
        ferruleBotY: 0.092 * S,
        ferruleTopY: 0.164 * S,
        rFerruleBot: 0.024 * S,
        rFerruleTop: 0.0165 * S,
        neckStartY: 0.156 * S,
        neckOffsetX: 0.034 * S,
        bladeBaseY: 0.242 * S,
        bladeLen: bladeLength * S,
        bladeHalfW: (bladeProfile === 'teardrop_spade' ? 0.062 : bladeProfile === 'offset_chisel' ? 0.058 : 0.056) * S,
        bladeThickX: 0.013 * S,
        rGem: 0.014 * S
    });

    const matWood = makeMat('mat_knife_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matBrass = makeMat('mat_knife_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_knife_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matDarkSteel = makeMat('mat_knife_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matCord = makeMat('mat_knife_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matPaintPrimary = makeMat('mat_knife_paint_primary', 'primary_surface', {
        color: paintPrimaryHex, roughness: 0.14, metalness: 0.05, hdrClearcoat: 0.85,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });
    const matPaintSecondary = makeMat('mat_knife_paint_secondary', 'secondary_trim', {
        color: pal.paintSecondary, roughness: 0.16, metalness: 0.04, hdrClearcoat: 0.80
    });
    const matPaintTertiary = makeMat('mat_knife_paint_tertiary', 'cloth_accent', {
        color: pal.paintTertiary, roughness: 0.16, metalness: 0.04, hdrClearcoat: 0.80
    });
    const matGem = makeMat('mat_knife_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.beech_atelier;
        const pHex = rHex(applied.accentColor, p.paintPrimary);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knife_wood) matByName.mat_knife_wood.color.set(p.wood);
        if (matByName.mat_knife_brass) matByName.mat_knife_brass.color.set(p.brass);
        if (matByName.mat_knife_steel) matByName.mat_knife_steel.color.set(p.steel);
        if (matByName.mat_knife_dark_steel) matByName.mat_knife_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_knife_cord) matByName.mat_knife_cord.color.set(p.cord);
        if (matByName.mat_knife_paint_primary) {
            matByName.mat_knife_paint_primary.color.set(pHex);
            setDayEmissive(matByName.mat_knife_paint_primary, gHex, 0.0);
            setNightEmissive(matByName.mat_knife_paint_primary, gHex, 0.55);
        }
        if (matByName.mat_knife_paint_secondary) matByName.mat_knife_paint_secondary.color.set(p.paintSecondary);
        if (matByName.mat_knife_paint_tertiary) matByName.mat_knife_paint_tertiary.color.set(p.paintTertiary);
        if (matByName.mat_knife_gem) {
            matByName.mat_knife_gem.color.set(gHex);
            setDayEmissive(matByName.mat_knife_gem, gHex, 0.25);
            setNightEmissive(matByName.mat_knife_gem, gHex, 1.45);
        }
    });

    // 1. Turned ergonomic hardwood handle centered around grip [0, 0, 0]
    const handleGeo = makeLatheProfile([
        [0, L.handleBotY],
        [0.018 * S, L.handleBotY + 0.005 * S],
        [0.027 * S, L.handleBotY + 0.022 * S],
        [L.rHandleBelly, -0.055 * S],
        [0.029 * S, 0.0],
        [0.024 * S, 0.042 * S],
        [L.rHandleNeck, 0.068 * S],
        [0.0235 * S, 0.092 * S],
        [0.022 * S, L.handleTopY],
        [0, L.handleTopY]
    ], 20);
    const handleMesh = markNamedPart(makeMesh('knife_handle_wood', handleGeo, matWood));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const thumbRestGeo = makeRoundedBox(0.016 * S, 0.036 * S, 0.026 * S, 0.006 * S, 2, 2.4);
    const thumbRest = makeMesh('knife_thumb_rest', thumbRestGeo, matWood);
    thumbRest.position.set(0.019 * S, 0.064 * S, 0);
    thumbRest.rotation.z = -0.14;
    animGroup.add(thumbRest);
    thumbRestGeo.dispose();

    const inlayRingBotGeo = new THREE.TorusGeometry(0.0285 * S, 0.0038 * S, 8, 20);
    const inlayRingBot = makeMesh('knife_inlay_ring_bot', inlayRingBotGeo, matBrass);
    inlayRingBot.rotation.x = Math.PI / 2;
    inlayRingBot.position.set(0, -0.104 * S, 0);
    animGroup.add(inlayRingBot);
    inlayRingBotGeo.dispose();

    const inlayRingTopGeo = new THREE.TorusGeometry(0.0222 * S, 0.0036 * S, 8, 20);
    const inlayRingTop = makeMesh('knife_inlay_ring_top', inlayRingTopGeo, matBrass);
    inlayRingTop.rotation.x = Math.PI / 2;
    inlayRingTop.position.set(0, 0.054 * S, 0);
    animGroup.add(inlayRingTop);
    inlayRingTopGeo.dispose();

    const cartoucheGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.052 * S, 0.024 * S, 0.004 * S, 2, 2.4));
    const cartouchePosX = markNamedPart(makeMesh('knife_cartouche_l', cartoucheGeo, matBrass));
    cartouchePosX.position.set(L.rHandleBelly - 0.003 * S, -0.022 * S, 0);
    const cartoucheNegX = makeMesh('knife_cartouche_r', cartoucheGeo, matBrass);
    cartoucheNegX.position.set(-(L.rHandleBelly - 0.003 * S), -0.022 * S, 0);
    animGroup.add(cartouchePosX, cartoucheNegX);
    cartoucheGeo.dispose();

    const matCartoucheDecal = makeCanvasDecal('mat_knife_cartouche_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2218';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('NO.05', w * 0.5, h * 0.5, w - 28);
    }, { width: 128, height: 256, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('knife_cartouche_decal', cartouchePosX, matCartoucheDecal, [0.018 * S, 0.042 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Stepped brass pommel cap, rivets, eyelet & skinned leather wrist cord
    const pommelGeo = makeLatheProfile([
        [0, L.pommelTipY],
        [0.012 * S, L.pommelTipY + 0.003 * S],
        [0.022 * S, L.pommelTipY + 0.014 * S],
        [0.026 * S, L.handleBotY + 0.012 * S],
        [0.023 * S, L.handleBotY + 0.020 * S],
        [0, L.handleBotY + 0.020 * S]
    ], 16);
    const pommelCap = markNamedPart(makeMesh('knife_pommel_cap', pommelGeo, matBrass));
    animGroup.add(pommelCap);
    pommelGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const pin = makeMesh(`knife_pommel_pin_${i + 1}`, pinGeo, matDarkSteel);
        pin.position.set(Math.cos(ang) * 0.0245 * S, L.handleBotY + 0.010 * S, Math.sin(ang) * 0.0245 * S);
        animGroup.add(pin);
    }

    const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0042 * S, 8, 16);
    const pommelEyelet = markNamedPart(makeMesh('knife_pommel_eyelet', eyeletGeo, matBrass));
    pommelEyelet.position.set(0, L.pommelTipY - L.rEyelet * 0.65, 0);
    animGroup.add(pommelEyelet);
    eyeletGeo.dispose();

    const crimpGeo = makeLatheProfile([
        [0, -0.012 * S], [0.0085 * S, -0.010 * S], [0.009 * S, 0.010 * S], [0, 0.012 * S]
    ], 12);
    const crimpBead = makeMesh('knife_lanyard_crimp', crimpGeo, matBrass);
    crimpBead.position.set(0, L.pommelTipY - L.rEyelet * 1.65, 0);
    animGroup.add(crimpBead);
    crimpGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelTipY - L.rEyelet * 1.55, 0], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const wristCord = makeSkinnedTube('knife_wrist_cord', [
        [0, 0, 0],
        [-0.008 * S, -0.042 * S, -0.006 * S],
        [-0.015 * S, -0.088 * S, -0.010 * S],
        [-0.012 * S, -0.118 * S, -0.008 * S]
    ], [0.007 * S, 0.009 * S, 0.0085 * S, 0.0045 * S], matCord, {
        boneCount: 3,
        bonePrefix: 'tassel',
        parent: tasselPivot,
        profile: 'strap',
        aspect: 0.38
    });
    for (const b of wristCord.bones) {
        registerJoint(b, {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-35, 35], z: [-35, 35] }
        });
    }

    // 3. Stepped brass ferrule, bead rings, rivets & core_pivot pigment gem
    const ferruleGeo = makeLatheProfile([
        [0, L.ferruleBotY],
        [L.rFerruleBot, L.ferruleBotY + 0.004 * S],
        [L.rFerruleBot * 0.96, L.ferruleBotY + 0.028 * S],
        [0.020 * S, L.ferruleBotY + 0.052 * S],
        [L.rFerruleTop, L.ferruleTopY - 0.004 * S],
        [0.014 * S, L.ferruleTopY],
        [0, L.ferruleTopY]
    ], 16);
    const ferruleMesh = markNamedPart(makeMesh('knife_ferrule_body', ferruleGeo, matBrass));
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const ringSpecs = [
        [L.ferruleBotY + 0.008 * S, L.rFerruleBot + 0.0015 * S],
        [L.ferruleBotY + 0.036 * S, 0.0222 * S],
        [L.ferruleTopY - 0.007 * S, L.rFerruleTop + 0.0015 * S]
    ];
    for (let i = 0; i < ringSpecs.length; i++) {
        const [ry, rr] = ringSpecs[i];
        const rGeo = new THREE.TorusGeometry(rr, 0.0032 * S, 8, 18);
        const rMesh = makeMesh(`knife_ferrule_ring_${i + 1}`, rGeo, matBrass);
        rMesh.rotation.x = Math.PI / 2;
        rMesh.position.set(0, ry, 0);
        animGroup.add(rMesh);
        rGeo.dispose();
    }

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        const fRiv = makeMesh(`knife_ferrule_rivet_${i + 1}`, pinGeo, matDarkSteel);
        fRiv.position.set(Math.cos(ang) * 0.0225 * S, L.ferruleBotY + 0.022 * S, Math.sin(ang) * 0.0225 * S);
        animGroup.add(fRiv);
    }

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    const ferruleBezel = markNamedPart(makeMesh('knife_ferrule_bezel', bezelGeo, matDarkSteel));
    ferruleBezel.position.set(0, L.ferruleBotY + 0.044 * S, 0.017 * S);
    animGroup.add(ferruleBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ferruleBotY + 0.044 * S, 0.026 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('knife_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 4. Cranked swan-neck steel tang & welded heel gusset
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.5));
    const tangBolster = markNamedPart(makeMesh('knife_tang_bolster', bolsterGeo, matDarkSteel));
    tangBolster.position.set(0, L.ferruleTopY + 0.008 * S, 0);
    animGroup.add(tangBolster);
    bolsterGeo.dispose();

    const neckGeo = makeTaperedTube([
        [0, L.neckStartY, 0],
        [0, L.ferruleTopY + 0.022 * S, 0],
        [L.neckOffsetX * 0.55, L.ferruleTopY + 0.048 * S, 0],
        [L.neckOffsetX, L.bladeBaseY - 0.012 * S, 0],
        [L.neckOffsetX, L.bladeBaseY + 0.024 * S, 0]
    ], [0.011 * S, 0.010 * S, 0.0095 * S, 0.0105 * S, 0.012 * S], 18, 10, {
        profile: 'strap',
        aspect: 0.42,
        widthHint: [0, 0, 1]
    });
    const crankedNeck = markNamedPart(makeMesh('knife_cranked_neck', neckGeo, matDarkSteel));
    animGroup.add(crankedNeck);
    neckGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.020 * S, -0.014 * S],
        [0.020 * S, -0.014 * S],
        [0.028 * S, 0.016 * S],
        [0, 0.042 * S],
        [-0.028 * S, 0.016 * S]
    ], L.bladeThickX * 1.48, 0.0035 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const heelGusset = markNamedPart(makeMesh('knife_heel_gusset', gussetGeo, matDarkSteel));
    heelGusset.position.set(L.neckOffsetX, L.bladeBaseY + 0.014 * S, 0);
    animGroup.add(heelGusset);
    gussetGeo.dispose();

    const heelRivetL = makeMesh('knife_heel_rivet_l', pinGeo, matBrass);
    heelRivetL.position.set(L.neckOffsetX + L.bladeThickX * 0.78, L.bladeBaseY + 0.016 * S, 0);
    const heelRivetR = makeMesh('knife_heel_rivet_r', pinGeo, matBrass);
    heelRivetR.position.set(L.neckOffsetX - L.bladeThickX * 0.78, L.bladeBaseY + 0.016 * S, 0);
    animGroup.add(heelRivetL, heelRivetR);
    pinGeo.dispose();

    // 5. Sculpted flexible spring-steel spatula blade (3 profiles)
    const hw = L.bladeHalfW;
    const bl = L.bladeLen;
    let bladePts;
    if (bladeProfile === 'teardrop_spade') {
        bladePts = [
            [-hw * 0.34, 0],
            [hw * 0.34, 0],
            [hw * 0.96, bl * 0.28],
            [hw * 0.92, bl * 0.56],
            [hw * 0.54, bl * 0.84],
            [0, bl],
            [-hw * 0.54, bl * 0.84],
            [-hw * 0.92, bl * 0.56],
            [-hw * 0.96, bl * 0.28]
        ];
    } else if (bladeProfile === 'offset_chisel') {
        bladePts = [
            [-hw * 0.42, 0],
            [hw * 0.42, 0],
            [hw * 0.78, bl * 0.38],
            [hw * 1.0, bl * 0.88],
            [hw * 0.84, bl],
            [-hw * 0.84, bl],
            [-hw * 1.0, bl * 0.88],
            [-hw * 0.78, bl * 0.38]
        ];
    } else {
        bladePts = [
            [-hw * 0.32, 0],
            [hw * 0.32, 0],
            [hw * 1.0, bl * 0.30],
            [hw * 0.72, bl * 0.62],
            [hw * 0.26, bl * 0.90],
            [0, bl],
            [-hw * 0.26, bl * 0.90],
            [-hw * 0.72, bl * 0.62],
            [-hw * 1.0, bl * 0.30]
        ];
    }

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.0042 * S, {
        axis: 'x',
        cornerRadius: 0.009 * S,
        bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('knife_blade_main', bladeGeo, matSteel));
    bladeMesh.position.set(L.neckOffsetX, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const midribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.011 * S, 0.020 * S],
        [0.011 * S, 0.020 * S],
        [0.007 * S, bl * 0.46],
        [0, bl * 0.60],
        [-0.007 * S, bl * 0.46]
    ], L.bladeThickX * 1.24, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }), 0.14);
    const bladeMidrib = makeMesh('knife_blade_midrib', midribGeo, matSteel);
    bladeMidrib.position.set(L.neckOffsetX, L.bladeBaseY, 0);
    animGroup.add(bladeMidrib);
    midribGeo.dispose();

    const matSteelStamp = makeCanvasDecal('mat_knife_steel_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3A414A';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#2B3038';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('INOX', w * 0.5, h * 0.5, w - 32);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.40 });
    mountSurfaceDecal('knife_blade_stamp_decal', bladeMesh, matSteelStamp, [0.044 * S, 0.018 * S], {
        face: '+x',
        offsetUV: [0, -bl * 0.26],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 6. Optional sculpted impasto oil paint dabs on spatula face & spreading edge
    if (hasPaintDabs) {
        const paintPrimaryGeo = makeSmoothBlob(0.028 * S, {
            wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.8, scaleX: 0.52, scaleY: 1.32, scaleZ: 0.88, seed: 11
        });
        const paintPrimary = markNamedPart(makeMesh('knife_paint_primary', paintPrimaryGeo, matPaintPrimary));
        paintPrimary.position.set(L.neckOffsetX + L.bladeThickX * 0.52, L.bladeBaseY + bl * 0.62, 0.010 * S);
        paintPrimary.rotation.set(0.18, 0.08, -0.08);
        animGroup.add(paintPrimary);
        paintPrimaryGeo.dispose();

        const paintSecondaryGeo = makeSmoothBlob(0.021 * S, {
            wSeg: 12, hSeg: 8, amp: 0.15, freq: 3.1, scaleX: 0.48, scaleY: 1.15, scaleZ: 0.82, seed: 23
        });
        const paintSecondary = markNamedPart(makeMesh('knife_paint_secondary', paintSecondaryGeo, matPaintSecondary));
        paintSecondary.position.set(L.neckOffsetX + L.bladeThickX * 0.58, L.bladeBaseY + bl * 0.44, -0.016 * S);
        paintSecondary.rotation.set(-0.22, -0.06, 0.05);
        animGroup.add(paintSecondary);
        paintSecondaryGeo.dispose();

        const smearGeo = makeTaperedTube([
            [L.neckOffsetX + L.bladeThickX * 0.32, L.bladeBaseY + bl * 0.42, hw * 0.68],
            [L.neckOffsetX + L.bladeThickX * 0.44, L.bladeBaseY + bl * 0.66, hw * 0.54],
            [L.neckOffsetX + L.bladeThickX * 0.22, L.bladeBaseY + bl * 0.88, hw * 0.18]
        ], [0.008 * S, 0.012 * S, 0.005 * S], 12, 8, {
            profile: 'ribbon',
            aspect: 0.45,
            normalHint: [1, 0, 0]
        });
        const paintSmear = makeMesh('knife_paint_edge_smear', smearGeo, matPaintTertiary);
        animGroup.add(paintSmear);
        smearGeo.dispose();

        const undersideDabGeo = makeSmoothBlob(0.016 * S, {
            wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: 0.42, scaleY: 1.10, scaleZ: 0.78, seed: 37
        });
        const paintUnderside = makeMesh('knife_paint_underside_dab', undersideDabGeo, matPaintPrimary);
        paintUnderside.position.set(L.neckOffsetX - L.bladeThickX * 0.48, L.bladeBaseY + bl * 0.70, 0.008 * S);
        animGroup.add(paintUnderside);
        undersideDabGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [L.neckOffsetX, L.bladeBaseY + bl, 0], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_trail']
    });
    addAutoCollider(animGroup, {
        name: 'col_palette_knife',
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}