// Asset: card_wolf_carving | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted 3D bas-relief howling wolf carving totem card with recessed frame, brass corner clamps, and tabletop cradle.
// 4-view polished (front_34 relief + stat plaque, back_34 Nordic crest medallion, top_down beveled rim, night_or_state runic glow).

export const meta = {
    id: 'card_wolf_carving',
    name: 'Wolf Carving Totem Card',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'tabletop_card', 'totem_relic'],
    sceneTags: ['card', 'wolf', 'carving', 'totem', 'boardgame', 'tabletop', 'wood', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        woodFinish: {
            type: 'select',
            group: 'style',
            default: 'oak_brass',
            options: ['oak_brass', 'obsidian_silver', 'bone_amber', 'pine_iron']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        reliefDepth: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.4, step: 0.1 },
        hasCornerClamps: { type: 'boolean', group: 'structure', default: true },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak & Brass Wolf Card',
            values: {
                woodFinish: 'oak_brass',
                accentColor: '',
                reliefDepth: 1.0,
                hasCornerClamps: true,
                hasDisplayStand: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Bare Pine Pocket Card',
            values: {
                woodFinish: 'pine_iron',
                accentColor: '',
                reliefDepth: 0.7,
                hasCornerClamps: false,
                hasDisplayStand: false,
                nightMode: false,
                scale: 0.8
            }
        },
        grand_max: {
            label: 'Grand Bone Alpha Totem',
            values: {
                woodFinish: 'bone_amber',
                accentColor: '',
                reliefDepth: 1.4,
                hasCornerClamps: true,
                hasDisplayStand: true,
                nightMode: false,
                scale: 1.25
            }
        },
        night_or_state: {
            label: 'Moonlit Obsidian Alpha',
            values: {
                woodFinish: 'obsidian_silver',
                accentColor: '#00E5FF',
                reliefDepth: 1.1,
                hasCornerClamps: true,
                hasDisplayStand: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Crimson Fang Relic',
            values: {
                woodFinish: 'obsidian_silver',
                accentColor: '#FF3B6B',
                reliefDepth: 1.2,
                hasCornerClamps: true,
                hasDisplayStand: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'card_raven_carving',
        'card_bear_carving',
        'wood_totem_stand',
        'nordic_bone_dice_set'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak_brass', 'obsidian_silver', 'bone_amber', 'pine_iron'], 'oak_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const reliefDepth = clamp(options.reliefDepth, 0.7, 1.4, 1.0);
    const hasCornerClamps = options.hasCornerClamps !== undefined ? Boolean(options.hasCornerClamps) : true;
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({
        woodFinish,
        accentColor,
        reliefDepth,
        hasCornerClamps,
        hasDisplayStand,
        nightMode,
        scale: S
    });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        oak_brass: {
            wood: '#8F5E38',
            relief: '#D9BC91',
            dark: '#4A2F1B',
            metal: '#D4A24C',
            glow: '#FF9E2C',
            cord: '#5A3A22',
            plaqueBg: '#EBD9B7',
            plaqueInk: '#3A2312'
        },
        obsidian_silver: {
            wood: '#323842',
            relief: '#9FA9B8',
            dark: '#1D2128',
            metal: '#C4D0DC',
            glow: '#00E5FF',
            cord: '#2B2F36',
            plaqueBg: '#252B34',
            plaqueInk: '#DCE6F2'
        },
        bone_amber: {
            wood: '#7A5030',
            relief: '#EFE4CE',
            dark: '#3E2616',
            metal: '#DFAC4A',
            glow: '#FFB300',
            cord: '#6B4226',
            plaqueBg: '#F4E8D1',
            plaqueInk: '#3B2314'
        },
        pine_iron: {
            wood: '#A67A4B',
            relief: '#E2C99E',
            dark: '#593C22',
            metal: '#545E6A',
            glow: '#56E39F',
            cord: '#4E3624',
            plaqueBg: '#EFE0C2',
            plaqueInk: '#362315'
        }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cardBotY = hasDisplayStand ? 0.028 * S : 0.0;
    const cardH = 0.42 * S;
    const cardW = 0.285 * S;
    const cardD = 0.036 * S;
    const recessD = 0.010 * S;
    const frameBorder = 0.022 * S;
    const reliefZ = cardD * 0.5 - recessD + 0.005 * S;
    const relS = reliefDepth * S;

    const L = strictLayout({
        S,
        cardBotY,
        cardW,
        cardH,
        cardD,
        cardCenterY: cardBotY + cardH * 0.5,
        recessD,
        frameBorder,
        reliefZ,
        relS,
        portraitCenterY: cardBotY + cardH * 0.615,
        portraitW: cardW - frameBorder * 2 - 0.010 * S,
        portraitH: cardH * 0.56,
        plaqueCenterY: cardBotY + cardH * 0.205,
        plaqueW: cardW - frameBorder * 2 - 0.008 * S,
        plaqueH: cardH * 0.225,
        moonY: cardBotY + cardH * 0.855,
        rBoss: 0.072 * S,
        rEye: 0.0105 * S,
        rRivet: 0.0068 * S,
        rRing: 0.016 * S,
        rCord: 0.0042 * S,
        standW: cardW + 0.056 * S,
        standH: 0.038 * S,
        standD: 0.135 * S
    });

    const matWood = makeMat('mat_card_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'wood',
        aoMode: 'warm',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRelief = makeMat('mat_carving_relief', 'primary_surface', {
        color: pal.relief,
        roughness: 0.60,
        metalness: 0.02,
        microKind: 'horn_bone',
        aoMode: 'warm',
        weathering: 'subtle'
    });
    const matDark = makeMat('mat_dark_inlay', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'wood',
        aoMode: 'warm'
    });
    const matMetal = makeMat('mat_metal_trim', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matCord = makeMat('mat_cord_leather', 'cloth_accent', {
        color: pal.cord,
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'leather'
    });

    const matFrontDecal = makeCanvasDecal('mat_card_stat_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = 3;
        ctx.strokeRect(22, 22, w - 44, h - 44);

        ctx.fillStyle = pal.plaqueInk;
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WOLF CARVING', w * 0.5, h * 0.34, w - 76);

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(54, h * 0.54);
        ctx.lineTo(w - 54, h * 0.54);
        ctx.stroke();

        ctx.fillStyle = pal.plaqueInk;
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText('ATK 3', 52, h * 0.76, 140);

        ctx.textAlign = 'center';
        ctx.fillStyle = glowHex;
        ctx.fillText('II', w * 0.5, h * 0.76, 80);

        ctx.textAlign = 'right';
        ctx.fillStyle = pal.plaqueInk;
        ctx.fillText('HP 2', w - 52, h * 0.76, 140);
    }, {
        width: 512,
        height: 256,
        roughness: 0.72,
        metalness: 0.04,
        transparent: false
    });

    const matBackDecal = makeCanvasDecal('mat_card_back_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.clearRect(0, 0, w, h);

        ctx.fillStyle = pal.dark;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 12, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.relief;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 36, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r - 36), cy + Math.sin(a) * (r - 36));
            ctx.lineTo(cx + Math.cos(a) * (r - 16), cy + Math.sin(a) * (r - 16));
            ctx.stroke();
        }

        ctx.fillStyle = pal.relief;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 86);
        ctx.lineTo(cx + 58, cy - 18);
        ctx.lineTo(cx + 38, cy + 72);
        ctx.lineTo(cx, cy + 92);
        ctx.lineTo(cx - 38, cy + 72);
        ctx.lineTo(cx - 58, cy - 18);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx - 22, cy - 8, 10, 0, Math.PI * 2);
        ctx.arc(cx + 22, cy - 8, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.dark;
        ctx.font = 'bold 26px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ALPHA', cx, cy + 44, 110);
    }, {
        width: 256,
        height: 256,
        roughness: 0.55,
        metalness: 0.14,
        clipCircle: true,
        transparent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_card_wood) matByName.mat_card_wood.color.set(p.wood);
        if (matByName.mat_carving_relief) matByName.mat_carving_relief.color.set(p.relief);
        if (matByName.mat_dark_inlay) matByName.mat_dark_inlay.color.set(p.dark);
        if (matByName.mat_metal_trim) matByName.mat_metal_trim.color.set(p.metal);
        if (matByName.mat_cord_leather) matByName.mat_cord_leather.color.set(p.cord);
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_rune_glow, g, 0.35);
            setNightEmissive(matByName.mat_rune_glow, g, 1.55);
        }
    });

    const cardSlabGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.cardW, L.cardH, L.cardD, L.frameBorder, L.recessD, 0.007 * S, { upAxis: '+z' })
    );
    const cardSlabMesh = markNamedPart(makeMesh('card_body_slab', cardSlabGeo, matWood));
    cardSlabMesh.position.set(0, L.cardCenterY, 0);
    animGroup.add(cardSlabMesh);
    cardSlabGeo.dispose();

    const backingGeo = makeRoundedBox(L.portraitW, L.portraitH, 0.008 * S, 0.003 * S, 1, 2.4);
    const backingMesh = markNamedPart(makeMesh('card_portrait_backing', backingGeo, matDark));
    backingMesh.position.set(0, L.portraitCenterY, L.reliefZ - 0.003 * S);
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portraitW + 0.010 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.3));
    const dividerMesh = makeMesh('card_mid_divider', dividerGeo, matMetal);
    dividerMesh.position.set(0, L.cardBotY + L.cardH * 0.332, L.cardD * 0.5 + 0.002 * S);
    animGroup.add(dividerMesh);
    dividerGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.014 * S, 0.004 * S, 2, 2.3));
    const plaqueMesh = markNamedPart(makeMesh('card_stat_plaque', plaqueGeo, matWood));
    plaqueMesh.position.set(0, L.plaqueCenterY, L.cardD * 0.5 - 0.001 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('card_stat_decal', plaqueMesh, matFrontDecal, [L.plaqueW * 0.90, L.plaqueH * 0.86], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const backInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW - 0.044 * S, L.cardH - 0.048 * S, 0.012 * S, 0.004 * S, 2, 2.4));
    const backInlayMesh = markNamedPart(makeMesh('card_back_inlay', backInlayGeo, matDark));
    backInlayMesh.position.set(0, L.cardCenterY, -L.cardD * 0.5 - 0.001 * S);
    animGroup.add(backInlayMesh);
    backInlayGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss, 0], [L.rBoss, 0.008 * S], [L.rBoss * 0.92, 0.014 * S], [0, 0.014 * S]
    ], 18));
    bossGeo.rotateX(-Math.PI * 0.5);
    const bossMesh = markNamedPart(makeMesh('card_back_medallion_boss', bossGeo, matMetal));
    bossMesh.position.set(0, L.cardCenterY, -L.cardD * 0.5 - 0.004 * S);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    mountSurfaceDecal('card_back_crest_decal', bossMesh, matBackDecal, [L.rBoss * 1.72, L.rBoss * 1.72], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const topCrestPts = [
        [-0.072 * S, 0],
        [-0.056 * S, 0.020 * S],
        [0, 0.032 * S],
        [0.056 * S, 0.020 * S],
        [0.072 * S, 0]
    ];
    const topCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(topCrestPts, L.cardD * 0.72, 0.004 * S, {
        bevelSegments: 2,
        cornerRadius: 0.004 * S
    }));
    const topCrestMesh = markNamedPart(makeMesh('card_top_crest_bar', topCrestGeo, matMetal));
    topCrestMesh.position.set(0, L.cardBotY + L.cardH - 0.006 * S, 0);
    animGroup.add(topCrestMesh);
    topCrestGeo.dispose();

    // Sculpted 3D Wolf Head Carving Relief (faceted hand-chiseled wood/bone planes)
    const wolfY = L.portraitCenterY - 0.016 * S;
    const craniumDepth = 0.018 * L.relS;
    const craniumPts = [
        [0, 0.070 * S],
        [0.050 * S, 0.054 * S],
        [0.068 * S, 0.008 * S],
        [0.048 * S, -0.052 * S],
        [0, -0.074 * S],
        [-0.048 * S, -0.052 * S],
        [-0.068 * S, 0.008 * S],
        [-0.050 * S, 0.054 * S]
    ];
    const craniumGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeBeveledExtrude(craniumPts, craniumDepth, 0.005 * S, { bevelSegments: 1, cornerRadius: 0.005 * S }))
    );
    const craniumMesh = markNamedPart(makeMesh('wolf_relief_cranium', craniumGeo, matRelief));
    craniumMesh.position.set(0, wolfY, L.reliefZ + craniumDepth * 0.35);
    animGroup.add(craniumMesh);
    craniumGeo.dispose();

    const browPts = [
        [0, 0.022 * S],
        [0.046 * S, 0.012 * S],
        [0.036 * S, -0.008 * S],
        [0, -0.002 * S],
        [-0.036 * S, -0.008 * S],
        [-0.046 * S, 0.012 * S]
    ];
    const browDepth = 0.012 * L.relS;
    const browGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeBeveledExtrude(browPts, browDepth, 0.003 * S, { bevelSegments: 1 }))
    );
    const browMesh = makeMesh('wolf_relief_brow_ridge', browGeo, matRelief);
    browMesh.position.set(0, wolfY + 0.028 * S, L.reliefZ + craniumDepth * 0.78 + browDepth * 0.35);
    browMesh.rotation.x = 0.14;
    animGroup.add(browMesh);
    browGeo.dispose();

    const snoutDepth = 0.022 * L.relS;
    const snoutPts = [
        [-0.022 * S, 0.026 * S],
        [0.022 * S, 0.026 * S],
        [0.030 * S, -0.018 * S],
        [0.016 * S, -0.044 * S],
        [-0.016 * S, -0.044 * S],
        [-0.030 * S, -0.018 * S]
    ];
    const snoutGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeBeveledExtrude(snoutPts, snoutDepth, 0.004 * S, { bevelSegments: 1 }))
    );
    const snoutMesh = markNamedPart(makeMesh('wolf_relief_snout', snoutGeo, matRelief));
    snoutMesh.position.set(0, wolfY - 0.016 * S, L.reliefZ + craniumDepth * 0.72 + snoutDepth * 0.42);
    snoutMesh.rotation.x = 0.10;
    animGroup.add(snoutMesh);
    snoutGeo.dispose();

    const noseGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.024 * S, 0.018 * S, 0.014 * L.relS, 0.004 * S, 1, 2.2)));
    const noseMesh = markNamedPart(makeMesh('wolf_relief_nose', noseGeo, matDark));
    noseMesh.position.set(0, wolfY - 0.036 * S, L.reliefZ + craniumDepth * 0.72 + snoutDepth * 0.92);
    noseMesh.rotation.x = 0.18;
    animGroup.add(noseMesh);
    noseGeo.dispose();

    const jawPts = [
        [-0.024 * S, 0.008 * S],
        [0.024 * S, 0.008 * S],
        [0.014 * S, -0.026 * S],
        [0, -0.036 * S],
        [-0.014 * S, -0.026 * S]
    ];
    const jawDepth = 0.012 * L.relS;
    const jawGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeBeveledExtrude(jawPts, jawDepth, 0.003 * S, { bevelSegments: 1 }))
    );
    const jawMesh = makeMesh('wolf_relief_jaw', jawGeo, matRelief);
    jawMesh.position.set(0, wolfY - 0.056 * S, L.reliefZ + craniumDepth * 0.55 + jawDepth * 0.35);
    animGroup.add(jawMesh);
    jawGeo.dispose();

    const earOuterPts = [
        [-0.024 * S, 0],
        [0.024 * S, 0],
        [0.014 * S, 0.044 * S],
        [0, 0.072 * S],
        [-0.016 * S, 0.042 * S]
    ];
    const earInnerPts = [
        [-0.013 * S, 0.006 * S],
        [0.013 * S, 0.006 * S],
        [0, 0.050 * S]
    ];
    const earDepth = 0.013 * L.relS;
    const earOuterGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeBeveledExtrude(earOuterPts, earDepth, 0.003 * S, { bevelSegments: 1 }))
    );
    const earInnerGeo = makeFaceted(makeBeveledExtrude(earInnerPts, 0.006 * L.relS, 0.002 * S, { bevelSegments: 1 }));

    for (const [tag, sgn, tiltZ] of [['l', 1, -0.26], ['r', -1, 0.30]]) {
        const earMesh = markNamedPart(makeMesh(`wolf_ear_${tag}`, earOuterGeo, matRelief));
        earMesh.position.set(sgn * 0.046 * S, wolfY + 0.046 * S, L.reliefZ + earDepth * 0.42);
        earMesh.rotation.set(0.06, -sgn * 0.14, tiltZ + (rand() - 0.5) * 0.04);
        animGroup.add(earMesh);

        const innerMesh = makeMesh(`wolf_ear_inner_${tag}`, earInnerGeo, matDark);
        innerMesh.position.set(sgn * 0.047 * S, wolfY + 0.048 * S, L.reliefZ + earDepth * 0.88);
        innerMesh.rotation.set(0.06, -sgn * 0.14, tiltZ);
        animGroup.add(innerMesh);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    const ruffPts = [
        [0, 0.022 * S],
        [0.042 * S, 0.014 * S],
        [0.054 * S, -0.008 * S],
        [0.022 * S, -0.022 * S],
        [0, -0.014 * S]
    ];
    const ruffDepth = 0.013 * L.relS;
    const ruffGeoL = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(ruffPts, ruffDepth, 0.003 * S, { bevelSegments: 1 })));
    const ruffPtsR = ruffPts.map(([x, y]) => [-x, y]).reverse();
    const ruffGeoR = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(ruffPtsR, ruffDepth, 0.003 * S, { bevelSegments: 1 })));

    for (const [tag, sgn, geo] of [['l', 1, ruffGeoL], ['r', -1, ruffGeoR]]) {
        const upperRuff = makeMesh(`wolf_cheek_ruff_${tag}`, geo, matRelief);
        upperRuff.position.set(sgn * 0.046 * S, wolfY + 0.004 * S, L.reliefZ + craniumDepth * 0.48);
        upperRuff.rotation.set(0, -sgn * 0.16, -sgn * 0.12);
        animGroup.add(upperRuff);

        const lowerRuff = makeMesh(`wolf_cheek_lower_${tag}`, geo, matRelief);
        lowerRuff.position.set(sgn * 0.036 * S, wolfY - 0.028 * S, L.reliefZ + craniumDepth * 0.42);
        lowerRuff.scale.set(0.84, 0.80, 0.88);
        lowerRuff.rotation.set(0, -sgn * 0.18, -sgn * 0.42);
        animGroup.add(lowerRuff);
    }
    ruffGeoL.dispose();
    ruffGeoR.dispose();

    const socketGeo = makeRoundedBox(0.026 * S, 0.014 * S, 0.008 * L.relS, 0.003 * S, 1, 2.2);
    const eyeGeo = makeFaceted(new THREE.OctahedronGeometry(L.rEye, 1));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const eyeSocket = makeMesh(`wolf_eye_socket_${tag}`, socketGeo, matDark);
        eyeSocket.position.set(sgn * 0.029 * S, wolfY + 0.010 * S, L.reliefZ + craniumDepth * 0.82);
        eyeSocket.rotation.set(0.08, -sgn * 0.22, sgn * 0.22);
        animGroup.add(eyeSocket);

        const eyeGem = markNamedPart(makeMesh(`wolf_eye_gem_${tag}`, eyeGeo, matGlow, false));
        eyeGem.position.set(sgn * 0.029 * S, wolfY + 0.010 * S, L.reliefZ + craniumDepth * 0.88 + 0.003 * L.relS);
        eyeGem.scale.set(1.15, 0.68, 0.65);
        eyeGem.rotation.set(0.08, -sgn * 0.22, sgn * 0.22);
        animGroup.add(eyeGem);
    }
    socketGeo.dispose();
    eyeGeo.dispose();

    // Energy Core Pivot hosting the Crescent Moon & Rune Crystal above the wolf
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.moonY, L.reliefZ + 0.006 * S], {
        role: 'energy_core',
        axes: ['z'],
        limitsDeg: { z: [-18, 18] }
    });

    const moonPts = [
        [-0.022 * S, 0.014 * S],
        [-0.010 * S, 0.003 * S],
        [0, 0.000 * S],
        [0.010 * S, 0.003 * S],
        [0.022 * S, 0.014 * S],
        [0.016 * S, -0.006 * S],
        [0, -0.014 * S],
        [-0.016 * S, -0.006 * S]
    ];
    const moonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(moonPts, 0.009 * L.relS, 0.002 * S, { bevelSegments: 1 }));
    const moonMesh = markNamedPart(makeMesh('wolf_crown_moon', moonGeo, matMetal));
    corePivot.add(moonMesh);
    moonGeo.dispose();

    const crownGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0));
    const crownGem = markNamedPart(makeMesh('wolf_crown_gem', crownGemGeo, matGlow, false));
    crownGem.position.set(0, 0.008 * S, 0.004 * L.relS);
    crownGem.scale.set(0.82, 1.25, 0.70);
    corePivot.add(crownGem);
    crownGemGeo.dispose();

    if (hasCornerClamps) {
        const bracketPts = [
            [0, 0],
            [0.044 * S, 0],
            [0.044 * S, 0.014 * S],
            [0.014 * S, 0.014 * S],
            [0.014 * S, 0.044 * S],
            [0, 0.044 * S]
        ];
        const bracketDepth = L.cardD + 0.012 * S;
        const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, bracketDepth, 0.003 * S, { bevelSegments: 2 }));
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

        const corners = [
            ['bl', -1, -1, 0],
            ['br', 1, -1, Math.PI * 0.5],
            ['tr', 1, 1, Math.PI],
            ['tl', -1, 1, -Math.PI * 0.5]
        ];
        let rivetIdx = 1;
        for (const [cTag, sx, sy, rz] of corners) {
            const cx = sx * (L.cardW * 0.5 + 0.005 * S);
            const cy = L.cardCenterY + sy * (L.cardH * 0.5 + 0.005 * S);
            const bMesh = makeMesh(`card_corner_${cTag}`, bracketGeo, matMetal);
            bMesh.position.set(cx, cy, 0);
            bMesh.rotation.z = rz;
            animGroup.add(bMesh);

            for (const sz of [1, -1]) {
                const riv = makeMesh(`card_rivet_${rivetIdx++}`, rivetGeo, matMetal);
                riv.position.set(
                    cx - sx * 0.011 * S,
                    cy - sy * 0.011 * S,
                    sz * (bracketDepth * 0.5 + 0.001 * S)
                );
                animGroup.add(riv);
            }
        }
        bracketGeo.dispose();
        rivetGeo.dispose();
    }

    if (hasDisplayStand) {
        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH, L.standD, 0.008 * S, 2, 2.4, 0.92));
        const baseMesh = markNamedPart(makeMesh('card_stand_base', baseGeo, matWood));
        baseMesh.position.set(0, L.standH * 0.5, 0);
        animGroup.add(baseMesh);
        baseGeo.dispose();

        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.048 * S, L.standD * 0.72, 0.005 * S, 2, 2.3));
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const cheek = makeMesh(`card_stand_cheek_${tag}`, cheekGeo, matDark);
            cheek.position.set(sgn * (L.cardW * 0.5 + 0.008 * S), L.standH + 0.014 * S, 0);
            animGroup.add(cheek);
        }
        cheekGeo.dispose();

        const frontBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.76, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.3));
        const frontBar = makeMesh('card_stand_front_bar', frontBarGeo, matMetal);
        frontBar.position.set(0, L.standH * 0.55, L.standD * 0.5 + 0.002 * S);
        animGroup.add(frontBar);
        frontBarGeo.dispose();

        // Asymmetric hanging wolf-fang totem charm on upper-right edge
        const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing, 0.0038 * S, 8, 16));
        const sideRing = makeMesh('card_side_ring', ringGeo, matMetal);
        sideRing.position.set(-L.cardW * 0.5 - 0.010 * S, L.cardBotY + L.cardH * 0.78, 0);
        sideRing.rotation.y = Math.PI * 0.5;
        animGroup.add(sideRing);
        ringGeo.dispose();

        const cordPts = [
            [-L.cardW * 0.5 - 0.018 * S, L.cardBotY + L.cardH * 0.76, 0],
            [-L.cardW * 0.5 - 0.026 * S, L.cardBotY + L.cardH * 0.68, 0.004 * S],
            [-L.cardW * 0.5 - 0.024 * S, L.cardBotY + L.cardH * 0.60, 0.002 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, L.rCord, 8, 6, { profile: 'round' });
        animGroup.add(makeMesh('card_totem_cord', cordGeo, matCord));
        cordGeo.dispose();

        const fangGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.003 * S, 0.010 * S], [0.009 * S, 0.036 * S], [0.011 * S, 0.052 * S], [0, 0.054 * S]
        ], 10)));
        const fangMesh = markNamedPart(makeMesh('card_totem_fang', fangGeo, matRelief));
        fangMesh.position.set(-L.cardW * 0.5 - 0.024 * S, L.cardBotY + L.cardH * 0.47, 0.002 * S);
        fangMesh.rotation.z = 0.14;
        animGroup.add(fangMesh);
        fangGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cardCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, {
        name: 'col_card_wolf_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'pickup'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}