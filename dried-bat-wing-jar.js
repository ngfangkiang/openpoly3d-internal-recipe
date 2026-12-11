// Asset: dried_bat_wing_jar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (alchemical_vessel) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'dried_bat_wing_jar',
    name: 'Dried Bat Wing Jar',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'alchemy_ingredient', 'specimen_jar'],
    sceneTags: ['jar', 'apothecary', 'alchemy', 'bat_wing', 'specimen', 'potion', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        hasWaxSealAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apothecary Specimen', values: { rarity: 'epic', accentColor: '', wingCount: 3, bodyHeight: 0.30, hasWaxSealAndTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Travel Jar', values: { rarity: 'common', accentColor: '', wingCount: 1, bodyHeight: 0.24, hasWaxSealAndTag: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Master Alchemist Jar', values: { rarity: 'legendary', accentColor: '', wingCount: 4, bodyHeight: 0.38, hasWaxSealAndTag: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Nocturnal Spore Glow', values: { rarity: 'epic', accentColor: '#A371F7', wingCount: 3, bodyHeight: 0.32, hasWaxSealAndTag: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Squat Bare Reagent', values: { rarity: 'rare', accentColor: '#2EE6A6', wingCount: 2, bodyHeight: 0.26, hasWaxSealAndTag: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'apothecary_mortar_pestle', 'dried_mandrake_root_jar', 'alchemist_reagent_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeRoundedBox, makeCurvedPatch, makeSmoothBlob, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingCount = clampInt(options.wingCount, 1, 4, 3);
    const bodyHeight = clamp(options.bodyHeight, 0.24, 0.38, 0.30);
    const hasWaxSealAndTag = options.hasWaxSealAndTag !== undefined ? Boolean(options.hasWaxSealAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, wingCount, bodyHeight, hasWaxSealAndTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { spore: '#D8B458', brass: '#8E8A7E', wax: '#9E3A32', wing: '#423234', glass: '#DCEBE4' },
        rare: { spore: '#2EE6A6', brass: '#A8B2BC', wax: '#2D6B8E', wing: '#362D3B', glass: '#D4F0EC' },
        epic: { spore: '#A371F7', brass: '#D4A24C', wax: '#9B2C48', wing: '#3A2836', glass: '#D8EFE8' },
        legendary: { spore: '#FF9E2C', brass: '#E6B84C', wax: '#B8253A', wing: '#33212A', glass: '#E6F2DC' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const sporeHex = resolveHex(accentColor, pal.spore);

    const bodyH = bodyHeight * S;
    const neckH = 0.068 * S;
    const rBelly = 0.128 * S;
    const rBase = rBelly * 0.80;
    const rShoulder = rBelly * 0.94;
    const rNeck = 0.072 * S;
    const rLip = rNeck * 1.18;
    const wallThick = 0.011 * S;
    const herbTopY = 0.048 * S;
    const corkTopY = bodyH + neckH + 0.052 * S;

    const L = strictLayout({
        S, bodyH, neckH, rBelly, rBase, rShoulder, rNeck, rLip, wallThick, herbTopY, corkTopY,
        wingCount, hasWaxSealAndTag
    });

    const evalOuterR = (y) => {
        if (y <= 0.020 * S) return L.rBase + (L.rBelly * 0.95 - L.rBase) * Math.max(0, y / (0.020 * S));
        if (y <= L.bodyH * 0.68) {
            const t = (y - 0.020 * S) / (L.bodyH * 0.68 - 0.020 * S);
            return L.rBelly * (0.95 + 0.05 * Math.sin(t * Math.PI));
        }
        if (y <= L.bodyH) {
            const t = (y - L.bodyH * 0.68) / (L.bodyH * 0.32);
            const s = t * t * (3 - 2 * t);
            return L.rShoulder * (1 - s) + L.rNeck * s;
        }
        if (y <= L.bodyH + L.neckH * 0.72) return L.rNeck;
        const t = Math.min(1, (y - (L.bodyH + L.neckH * 0.72)) / (L.neckH * 0.28));
        return L.rNeck + (L.rLip - L.rNeck) * t;
    };
    const evalInnerR = (y) => Math.max(0.024 * S, evalOuterR(y) - L.wallThick);

    const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false, renderOrder: 5
    });
    const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matCork = makeMat('mat_jar_cork', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matWax = makeMat('mat_jar_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.30, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.25
    });
    const matWingMembrane = makeMat('mat_bat_wing_membrane', 'organic_skin', {
        color: pal.wing, roughness: 0.76, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matWingBone = makeMat('mat_bat_wing_bone', 'secondary_trim', {
        color: '#C8B496', roughness: 0.62, metalness: 0.02, microKind: 'horn_bone'
    });
    const matHerbBed = makeMat('mat_jar_herb_bed', 'stone_mineral', {
        color: '#6E6346', roughness: 0.88, metalness: 0.0, microKind: 'stone'
    });
    const matSpore = makeMat('mat_jar_spore', 'emissive_core', {
        color: sporeHex, roughness: 0.14, metalness: 0.06,
        emissive: sporeHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: sporeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: sporeHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matParchment = makeMat('mat_jar_parchment', 'cloth_accent', {
        color: '#EBD9B7', roughness: 0.80, metalness: 0.0, microKind: 'cloth'
    });
    const matTwine = makeMat('mat_jar_twine', 'cloth_accent', {
        color: '#B89B6A', roughness: 0.90, metalness: 0.0, microKind: 'woven_basket'
    });

    const decalFrontLabel = makeCanvasDecal('decal_bat_wing_label', (ctx, w, h) => {
        ctx.fillStyle = '#EEDEC0';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        // Stylized bat silhouette icon
        ctx.fillStyle = '#3B232E';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.quadraticCurveTo(w * 0.36, h * 0.14, w * 0.22, h * 0.30);
        ctx.quadraticCurveTo(w * 0.32, h * 0.30, w * 0.35, h * 0.40);
        ctx.quadraticCurveTo(w * 0.44, h * 0.34, w * 0.5, h * 0.44);
        ctx.quadraticCurveTo(w * 0.56, h * 0.34, w * 0.65, h * 0.40);
        ctx.quadraticCurveTo(w * 0.68, h * 0.30, w * 0.78, h * 0.30);
        ctx.quadraticCurveTo(w * 0.64, h * 0.14, w * 0.5, h * 0.20);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#2B1B14';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('BAT WINGS', w * 0.5, h * 0.62, w - 76);

        ctx.fillStyle = '#7A2E3A';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillText('DRIED · NOCTIS GRADE A', w * 0.5, h * 0.80, w - 76);
    }, { width: 512, height: 320, roughness: 0.78, metalness: 0.0, transparent: false });

    const decalWaxCrest = makeCanvasDecal('decal_wax_crest', (ctx, w, h) => {
        ctx.fillStyle = '#801F36';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8B86D';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2C97D';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.32);
        ctx.lineTo(w * 0.24, h * 0.48);
        ctx.lineTo(w * 0.38, h * 0.58);
        ctx.lineTo(w * 0.5, h * 0.72);
        ctx.lineTo(w * 0.62, h * 0.58);
        ctx.lineTo(w * 0.76, h * 0.48);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, roughness: 0.32, metalness: 0.12, clipCircle: true });

    const decalHangTag = makeCanvasDecal('decal_hang_tag', (ctx, w, h) => {
        ctx.fillStyle = '#EFE0C2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#3B232E';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('LOT IV', w * 0.5, h * 0.44, w - 40);
        ctx.fillStyle = '#8C2D3C';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillText('13-B', w * 0.5, h * 0.70, w - 40);
    }, { width: 256, height: 320, roughness: 0.80, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.spore);
        if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
        if (matByName.mat_jar_wax) matByName.mat_jar_wax.color.set(p.wax);
        if (matByName.mat_bat_wing_membrane) matByName.mat_bat_wing_membrane.color.set(p.wing);
        if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
        if (matByName.mat_jar_spore) {
            matByName.mat_jar_spore.color.set(g);
            setDayEmissive(matByName.mat_jar_spore, g, 0.28);
            setNightEmissive(matByName.mat_jar_spore, g, 1.35);
        }
    });

    // 1. Primary Vessel: Outer Glass Apothecary Jar
    const jarProfile = [
        [0, 0],
        [L.rBase, 0],
        [L.rBelly * 0.95, 0.020 * S],
        [L.rBelly, L.bodyH * 0.34],
        [L.rBelly * 0.99, L.bodyH * 0.64],
        [L.rShoulder, L.bodyH * 0.74],
        [L.rNeck, L.bodyH],
        [L.rNeck, L.bodyH + L.neckH * 0.72],
        [L.rLip, L.bodyH + L.neckH * 0.86],
        [L.rLip, L.bodyH + L.neckH],
        [L.rNeck * 0.82, L.bodyH + L.neckH],
        [L.rNeck * 0.82, L.bodyH]
    ];
    const glassGeo = makeLatheProfile(jarProfile, 22);
    const jarGlassMesh = markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false));
    animGroup.add(jarGlassMesh);
    glassGeo.dispose();

    // Brass base foot ring & 4 chunky rubber/brass feet
    const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase * 1.04, 0],
        [L.rBase * 1.08, 0.018 * S],
        [L.rBase * 0.96, 0.020 * S],
        [L.rBase * 0.92, 0.008 * S],
        [0, 0.008 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('jar_base_ring', baseRingGeo, matBrass)));
    baseRingGeo.dispose();

    const footGeo = makeRoundedBox(0.024 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`jar_base_foot_${i + 1}`, footGeo, matBrass);
        foot.position.set(Math.cos(a) * L.rBase * 0.92, 0.006 * S, Math.sin(a) * L.rBase * 0.92);
        foot.rotation.y = -a;
        animGroup.add(foot);
    }
    footGeo.dispose();

    // 2. Interior Opaque Preservative Herb Bed + Glowing Arcane Spore Crystals
    const rHerb = evalInnerR(L.herbTopY) - 0.004 * S;
    const herbGeo = makeLatheProfile([
        [0, 0.014 * S],
        [rHerb * 0.88, 0.014 * S],
        [rHerb, 0.032 * S],
        [rHerb * 0.96, L.herbTopY - 0.006 * S],
        [rHerb * 0.52, L.herbTopY + 0.004 * S],
        [0, L.herbTopY + 0.007 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('jar_herb_bed', herbGeo, matHerbBed)));
    herbGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.herbTopY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { bobAmpMeters: 0.003 * S, bobHz: 0.6 }
    });
    const sporeGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.8, scaleX: 1.0, scaleY: 1.35, scaleZ: 0.9, seed: 17 });
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.18) * Math.PI;
        const rad = rHerb * (0.48 + (i % 2) * 0.18);
        const spore = makeMesh(`jar_spore_crystal_${i + 1}`, sporeGeo, matSpore, false);
        spore.position.set(Math.cos(ang) * rad, 0.004 * S + (i % 2) * 0.004 * S, Math.sin(ang) * rad);
        spore.rotation.set((rand() - 0.5) * 0.3, ang, (rand() - 0.5) * 0.3);
        spore.scale.setScalar(0.82 + (i % 3) * 0.14);
        corePivot.add(spore);
    }
    sporeGeo.dispose();

    // 3. Hero Interior Specimens: Sculpted Dried Bat Wings (analytically bounded inside evalInnerR)
    const availWingH = Math.max(0.11 * S, L.bodyH * 0.74 - L.herbTopY);
    const wingH = Math.min(availWingH * 0.92, 0.185 * S);
    const wingW = Math.min(evalInnerR(L.bodyH * 0.45) * 1.18, 0.115 * S);

    // 2D bat wing silhouette (wrist at bottom-left [-0.42*W, 0.12*H], arch up to [0.10*W, 0.98*H], 3 scalloped bays)
    const wingPts2D = [
        [-0.44 * wingW, 0.08 * wingH],
        [-0.36 * wingW, 0.46 * wingH],
        [-0.14 * wingW, 0.84 * wingH],
        [0.14 * wingW, 1.00 * wingH],
        [0.46 * wingW, 0.88 * wingH],
        [0.32 * wingW, 0.66 * wingH],
        [0.42 * wingW, 0.50 * wingH],
        [0.18 * wingW, 0.38 * wingH],
        [0.24 * wingW, 0.18 * wingH],
        [0.02 * wingW, 0.16 * wingH],
        [-0.18 * wingW, 0.00 * wingH]
    ];
    const wingMembraneGeo = makeBeveledExtrude(wingPts2D, 0.005 * S, 0.002 * S, {
        axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1, creaseDeg: 35
    });

    const leadArmGeo = makeTaperedTube([
        [-0.44 * wingW, 0.08 * wingH, 0],
        [-0.35 * wingW, 0.48 * wingH, 0.002 * S],
        [-0.12 * wingW, 0.85 * wingH, 0.002 * S],
        [0.14 * wingW, 0.99 * wingH, 0],
        [0.45 * wingW, 0.87 * wingH, -0.001 * S]
    ], [0.0055 * S, 0.0046 * S, 0.0038 * S, 0.0028 * S, 0.0018 * S], 10, 6);

    const fingerSpars = [
        [[-0.12 * wingW, 0.85 * wingH, 0.002 * S], [0.16 * wingW, 0.68 * wingH, 0.001 * S], [0.41 * wingW, 0.50 * wingH, 0]],
        [[-0.12 * wingW, 0.85 * wingH, 0.002 * S], [0.06 * wingW, 0.52 * wingH, 0.001 * S], [0.23 * wingW, 0.19 * wingH, 0]],
        [[-0.12 * wingW, 0.85 * wingH, 0.002 * S], [-0.14 * wingW, 0.44 * wingH, 0.001 * S], [-0.18 * wingW, 0.02 * wingH, 0]]
    ].map((pts) => makeTaperedTube(pts, [0.0034 * S, 0.0024 * S, 0.0014 * S], 7, 5));

    const thumbClawGeo = makeTaperedTube([
        [-0.12 * wingW, 0.85 * wingH, 0.002 * S],
        [-0.18 * wingW, 0.96 * wingH, 0.004 * S],
        [-0.12 * wingW, 1.02 * wingH, 0.004 * S]
    ], [0.0028 * S, 0.0020 * S, 0.0009 * S], 5, 5);

    const maxInnerR = evalInnerR(L.bodyH * 0.48) - 0.010 * S;
    const radialOffset = wingCount === 1 ? 0.004 * S : Math.min(0.032 * S, Math.max(0.012 * S, maxInnerR - wingW * 0.52));

    for (let i = 0; i < wingCount; i++) {
        const wingGrp = makeGroup(`bat_wing_${i + 1}`);
        const az = wingCount === 1
            ? 0.22
            : (i / wingCount) * Math.PI * 2 + 0.35;
        const yBase = L.herbTopY - 0.008 * S + (i % 2) * 0.010 * S;
        const wScale = 0.88 + ((i * 7) % 3) * 0.06;

        wingGrp.position.set(Math.cos(az) * radialOffset, yBase, Math.sin(az) * radialOffset);
        wingGrp.rotation.set(
            (rand() - 0.5) * 0.14,
            -az + Math.PI * 0.42 + (rand() - 0.5) * 0.22,
            (rand() - 0.5) * 0.16
        );
        wingGrp.scale.setScalar(wScale);

        wingGrp.add(makeMesh(`bat_wing_membrane_${i + 1}`, wingMembraneGeo, matWingMembrane));
        wingGrp.add(makeMesh(`bat_wing_arm_${i + 1}`, leadArmGeo, matWingBone));
        wingGrp.add(makeMesh(`bat_wing_thumb_${i + 1}`, thumbClawGeo, matWingBone));
        fingerSpars.forEach((fGeo, fi) => {
            wingGrp.add(makeMesh(`bat_wing_finger_${i + 1}_${fi + 1}`, fGeo, matWingBone));
        });
        animGroup.add(markNamedPart(wingGrp));
    }
    wingMembraneGeo.dispose();
    leadArmGeo.dispose();
    thumbClawGeo.dispose();
    fingerSpars.forEach((g) => g.dispose());

    // 4. Chunky Cork Stopper, Wax Cap & Brass Pull Ring
    const rCorkBot = L.rNeck * 0.76;
    const rCorkTop = L.rNeck * 0.94;
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.30],
        [rCorkBot, L.bodyH + L.neckH * 0.30],
        [L.rNeck * 0.84, L.bodyH + L.neckH * 0.96],
        [rCorkTop, L.corkTopY - 0.008 * S],
        [rCorkTop * 0.88, L.corkTopY],
        [0, L.corkTopY + 0.004 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('jar_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const waxCapGeo = makeLatheProfile([
        [0, L.corkTopY - 0.006 * S],
        [rCorkTop * 0.98, L.corkTopY - 0.012 * S],
        [rCorkTop * 1.03, L.corkTopY - 0.002 * S],
        [rCorkTop * 0.88, L.corkTopY + 0.008 * S],
        [0, L.corkTopY + 0.010 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('jar_cork_wax_cap', waxCapGeo, matWax)));
    waxCapGeo.dispose();

    const dripGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.4, scaleX: 0.95, scaleY: 1.85, scaleZ: 0.85, seed: 31 });
    for (const [di, angDeg, dropLen] of [[1, 22, 1.0], [2, 148, 0.82], [3, -64, 1.15]]) {
        const a = (angDeg * Math.PI) / 180;
        const drip = makeMesh(`jar_wax_drip_${di}`, dripGeo, matWax);
        drip.position.set(Math.sin(a) * rCorkTop * 0.98, L.corkTopY - 0.012 * S, Math.cos(a) * rCorkTop * 0.98);
        drip.scale.set(0.9, dropLen, 0.9);
        animGroup.add(drip);
    }
    dripGeo.dispose();

    const pullRingGeo = makeTaperedTube([
        [-0.016 * S, L.corkTopY + 0.006 * S, 0],
        [-0.018 * S, L.corkTopY + 0.024 * S, 0],
        [0, L.corkTopY + 0.032 * S, 0],
        [0.018 * S, L.corkTopY + 0.024 * S, 0],
        [0.016 * S, L.corkTopY + 0.006 * S, 0]
    ], 0.004 * S, 12, 6);
    animGroup.add(makeMesh('jar_cork_pull_ring', pullRingGeo, matBrass));
    pullRingGeo.dispose();

    // 5. Neck Brass Collar, Lip Rim & Rivets
    const neckBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.98, L.bodyH + 0.006 * S],
        [L.rNeck * 1.14, L.bodyH + 0.010 * S],
        [L.rNeck * 1.14, L.bodyH + 0.032 * S],
        [L.rNeck * 0.98, L.bodyH + 0.036 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('jar_neck_collar', neckBandGeo, matBrass)));
    neckBandGeo.dispose();

    const lipBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.90, L.bodyH + L.neckH * 0.84],
        [L.rLip * 1.04, L.bodyH + L.neckH * 0.86],
        [L.rLip * 1.04, L.bodyH + L.neckH + 0.004 * S],
        [L.rNeck * 0.90, L.bodyH + L.neckH + 0.004 * S]
    ], 18));
    animGroup.add(makeMesh('jar_lip_rim', lipBandGeo, matBrass));
    lipBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const riv = makeMesh(`jar_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(a) * L.rNeck * 1.13, L.bodyH + 0.021 * S, Math.sin(a) * L.rNeck * 1.13);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 6. Front Curved Parchment Apothecary Label (+Z)
    const labelY = L.bodyH * 0.44;
    const labelW = L.rBelly * 1.12;
    const labelH = Math.min(L.bodyH * 0.34, 0.105 * S);
    const labelR = evalOuterR(labelY) + 0.006 * S;
    const labelGeo = makeCurvedPatch(labelW, labelH, 0.004 * S, 0.92 / labelR, 0, { segX: 12, segY: 4 });
    const labelMesh = markNamedPart(makeMesh('jar_front_label_plaque', labelGeo, matParchment));
    labelMesh.position.set(0, labelY, labelR);
    animGroup.add(labelMesh);
    labelGeo.dispose();

    mountSurfaceDecal('jar_front_label_decal', labelMesh, decalFrontLabel, [labelW * 0.92, labelH * 0.90], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 7. Structure Knob: Twine Wrap, Wax Seal, Hanging Specimen Tag & Rear Wire Bail Clasp
    if (hasWaxSealAndTag) {
        const twineGeo = wrapRibbonOnSurface(
            (y) => evalOuterR(y) + 0.005 * S,
            L.bodyH + 0.036 * S,
            L.bodyH + L.neckH * 0.78,
            { turns: 3.5, samples: 44, thickness: 0.005 * S, width: 0.007 * S, profile: 'round' }
        );
        animGroup.add(markNamedPart(makeMesh('jar_neck_twine', twineGeo, matTwine)));
        twineGeo.dispose();

        // Front Wax Seal Medallion on neck twine (+Z)
        const sealY = L.bodyH + L.neckH * 0.54;
        const sealR = evalOuterR(sealY) + 0.011 * S;
        const sealGeo = makeLatheProfile([
            [0, -0.005 * S], [0.022 * S, -0.005 * S], [0.024 * S, 0.002 * S],
            [0.019 * S, 0.005 * S], [0, 0.005 * S]
        ], 14);
        sealGeo.rotateX(Math.PI * 0.5);
        const sealMesh = markNamedPart(makeMesh('jar_neck_wax_seal', sealGeo, matWax));
        sealMesh.position.set(0, sealY, sealR);
        animGroup.add(sealMesh);
        sealGeo.dispose();

        mountSurfaceDecal('jar_wax_seal_decal', sealMesh, decalWaxCrest, [0.032 * S, 0.032 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
        });

        // Hanging Parchment Specimen Tag staggered to front-right (+52 deg) strictly outside maxOuterR
        const tagAz = (52 * Math.PI) / 180;
        const sAz = Math.sin(tagAz);
        const cAz = Math.cos(tagAz);
        const tagY = L.bodyH * 0.62;
        const maxBellySpanR = Math.max(evalOuterR(tagY - 0.04 * S), evalOuterR(tagY), evalOuterR(tagY + 0.04 * S), L.rBelly);
        const tagClearR = maxBellySpanR + 0.014 * S;

        const cordGeo = makeTaperedTube([
            [sAz * (L.rNeck + 0.006 * S), L.bodyH + L.neckH * 0.56, cAz * (L.rNeck + 0.006 * S)],
            [sAz * (L.rShoulder + 0.016 * S), L.bodyH * 0.86, cAz * (L.rShoulder + 0.016 * S)],
            [sAz * tagClearR, tagY + 0.034 * S, cAz * tagClearR]
        ], 0.003 * S, 10, 5);
        animGroup.add(makeMesh('jar_tag_cord', cordGeo, matTwine));
        cordGeo.dispose();

        const tagW = 0.044 * S;
        const tagH = 0.058 * S;
        const tagGeo = makeRoundedBox(tagW, tagH, 0.006 * S, 0.003 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('jar_hanging_tag', tagGeo, matParchment));
        tagMesh.position.set(sAz * tagClearR, tagY, cAz * tagClearR);
        tagMesh.rotation.set(0.06, tagAz, -0.08);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('jar_hanging_tag_decal', tagMesh, decalHangTag, [tagW * 0.86, tagH * 0.84], {
            face: '+z', surfaceOffset: 0.0045, parent: tagMesh
        });

        const grommetGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 8);
        grommetGeo.rotateX(Math.PI * 0.5);
        const grommet = makeMesh('jar_tag_grommet', grommetGeo, matBrass);
        grommet.position.set(0, tagH * 0.36, 0);
        tagMesh.add(grommet);
        grommetGeo.dispose();

        // Rear Brass Bail Hinge & Side Wire Clasp (back_34 & top_down silhouette detail)
        const hingeY = L.bodyH + 0.021 * S;
        const hingeGeo = makeRoundedBox(0.034 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.5);
        const hingeMesh = markNamedPart(makeMesh('jar_rear_clasp_hinge', hingeGeo, matBrass));
        hingeMesh.position.set(0, hingeY, -(L.rNeck * 1.12));
        animGroup.add(hingeMesh);
        hingeGeo.dispose();

        const bailR = L.rLip * 1.10;
        const bailGeo = makeTaperedTube([
            [-0.015 * S, hingeY, -(L.rNeck * 1.15)],
            [-bailR, hingeY + 0.022 * S, -0.02 * S],
            [-bailR * 0.92, L.corkTopY - 0.002 * S, 0.01 * S],
            [0, L.corkTopY + 0.016 * S, 0.022 * S],
            [bailR * 0.92, L.corkTopY - 0.002 * S, 0.01 * S],
            [bailR, hingeY + 0.022 * S, -0.02 * S],
            [0.015 * S, hingeY, -(L.rNeck * 1.15)]
        ], 0.0038 * S, 18, 6);
        animGroup.add(markNamedPart(makeMesh('jar_wire_bail', bailGeo, matBrass)));
        bailGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bat_wing_jar', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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