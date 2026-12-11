// Asset: slime_gel_jar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Wide-mouth vinyl_chibi apothecary slime gel jar with opaque glossy gel, meniscus domes,
// floating bubbles, rim goo drips, cork wax seal, canvas label, and optional brass wire bail + tag.

export const meta = {
    id: 'slime_gel_jar',
    name: 'Slime Gel Jar',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'alchemical_ingredient', 'crafting_material'],
    sceneTags: ['slime', 'gel', 'jar', 'alchemy', 'potion', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'uncommon', options: ['common', 'uncommon', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.45, max: 0.90, step: 0.05 },
        jarHeight: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        hasBailAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Slime Jar',
            values: { rarity: 'uncommon', accentColor: '', fillRatio: 0.78, jarHeight: 0.30, hasBailAndTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Small Sample Jar',
            values: { rarity: 'common', accentColor: '', fillRatio: 0.50, jarHeight: 0.24, hasBailAndTag: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Royal Void Slime Vat',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.90, jarHeight: 0.38, hasBailAndTag: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Gel',
            values: { rarity: 'rare', accentColor: '#00E5FF', fillRatio: 0.80, jarHeight: 0.30, hasBailAndTag: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Uncaged Berry Slime',
            values: { rarity: 'epic', accentColor: '#FF4F8B', fillRatio: 0.65, jarHeight: 0.34, hasBailAndTag: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'alchemist_mortar_pestle', 'herb_bundle_pouch', 'crystal_mana_shard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeSmoothBlob, makeCurvedPatch, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'uncommon', 'rare', 'epic'], 'uncommon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.90, 0.78);
    const jarHeight = clamp(options.jarHeight, 0.24, 0.38, 0.30);
    const hasBailAndTag = options.hasBailAndTag !== undefined ? Boolean(options.hasBailAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, jarHeight, hasBailAndTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { gel: '#7AD94A', bubble: '#C4FF8A', metal: '#8E99A8', cork: '#9C6B3F', seal: '#C93B4B', grade: 'GRADE I' },
        uncommon: { gel: '#38D66B', bubble: '#A8FFBC', metal: '#D4A24C', cork: '#966338', seal: '#C93B4B', grade: 'GRADE II' },
        rare: { gel: '#1FC8E8', bubble: '#9BF4FF', metal: '#C6D2DF', cork: '#8A5A32', seal: '#2F6FD6', grade: 'GRADE III' },
        epic: { gel: '#A654F7', bubble: '#E2B8FF', metal: '#E6B84C', cork: '#7D4F2B', seal: '#D93B78', grade: 'PURE IV' }
    };
    const pal = PALETTES[rarity] || PALETTES.uncommon;
    const gelHex = resolveHex(accentColor, pal.gel);
    const bubbleHex = accentColor ? gelHex : pal.bubble;

    const L = strictLayout({
        S,
        rBase: 0.122 * S,
        rBelly: 0.156 * S,
        rShoulder: 0.138 * S,
        rNeck: 0.098 * S,
        rRim: 0.114 * S,
        bodyH: jarHeight * S,
        neckH: 0.052 * S,
        lipH: 0.022 * S,
        lidH: 0.050 * S,
        liqBotY: 0.016 * S,
        wallThick: 0.012 * S
    });

    const neckBaseY = L.bodyH;
    const neckTopY = L.bodyH + L.neckH;
    const rimTopY = neckTopY + L.lipH;
    const corkTopY = rimTopY + L.lidH;
    const liqTopY = L.liqBotY + (L.bodyH - L.liqBotY - 0.016 * S) * fillRatio;

    const evalOuterR = (y) => {
        if (y <= 0) return L.rBase;
        if (y <= L.bodyH * 0.14) {
            const t = y / (L.bodyH * 0.14);
            return L.rBase + (L.rBelly * 0.94 - L.rBase) * Math.sin(t * Math.PI * 0.5);
        }
        if (y <= L.bodyH * 0.72) {
            const t = (y - L.bodyH * 0.14) / (L.bodyH * 0.58);
            return L.rBelly * (0.94 + 0.06 * Math.sin(t * Math.PI));
        }
        if (y <= L.bodyH) {
            const t = (y - L.bodyH * 0.72) / (L.bodyH * 0.28);
            const s = t * t * (3 - 2 * t);
            return L.rBelly * 0.94 + (L.rNeck - L.rBelly * 0.94) * s;
        }
        if (y <= neckTopY) return L.rNeck;
        return L.rRim;
    };

    const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
        color: '#DFF7FF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matSlime = makeMat('mat_slime_gel', 'emissive_core', {
        color: gelHex,
        roughness: 0.12,
        metalness: 0.04,
        clearcoat: 0.85,
        clearcoatRoughness: 0.10,
        emissive: gelHex,
        emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gelHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: gelHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matBubble = makeMat('mat_slime_bubble', 'emissive_core', {
        color: bubbleHex,
        roughness: 0.10,
        metalness: 0.02,
        emissive: bubbleHex,
        emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: bubbleHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: bubbleHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCork = makeMat('mat_jar_cork', 'wood_natural', {
        color: pal.cork,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cork'
    });

    const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });

    const matTwine = makeMat('mat_jar_twine', 'cloth_accent', {
        color: '#C7A97B',
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'woven_basket'
    });

    const matParchment = makeMat('mat_jar_parchment', 'primary_surface', {
        color: '#F3E5C8',
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'cloth'
    });

    const matWax = makeMat('mat_jar_wax', 'secondary_trim', {
        color: pal.seal,
        roughness: 0.36,
        metalness: 0.04
    });

    const matLabelDecal = makeCanvasDecal('mat_slime_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5E7C8';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 14;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.lineWidth = 4;
        ctx.strokeRect(36, 36, w - 72, h - 72);

        ctx.fillStyle = '#3B2818';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SLIME GEL', w * 0.5, h * 0.24, w - 100);

        ctx.fillStyle = gelHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.38);
        ctx.bezierCurveTo(w * 0.62, h * 0.52, w * 0.64, h * 0.66, w * 0.5, h * 0.68);
        ctx.bezierCurveTo(w * 0.36, h * 0.66, w * 0.38, h * 0.52, w * 0.5, h * 0.38);
        ctx.fill();
        ctx.strokeStyle = '#3B2818';
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.ellipse(w * 0.45, h * 0.53, 10, 18, -0.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#6E4726';
        ctx.font = 'bold 34px monospace';
        ctx.fillText(pal.grade, w * 0.5, h * 0.81, w - 120);
    }, { width: 512, height: 384, roughness: 0.82, metalness: 0.0, transparent: false });

    const matSealDecal = makeCanvasDecal('mat_wax_seal_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.seal;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#FFE3A3';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFE3A3';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.26);
        ctx.bezierCurveTo(w * 0.66, h * 0.46, w * 0.66, h * 0.70, w * 0.5, h * 0.72);
        ctx.bezierCurveTo(w * 0.34, h * 0.70, w * 0.34, h * 0.46, w * 0.5, h * 0.26);
        ctx.fill();
    }, { size: 256, roughness: 0.34, metalness: 0.06, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.uncommon;
        const g = rHex(applied.accentColor, p.gel);
        const b = applied.accentColor ? g : p.bubble;
        if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.metal);
        if (matByName.mat_jar_cork) matByName.mat_jar_cork.color.set(p.cork);
        if (matByName.mat_jar_wax) matByName.mat_jar_wax.color.set(p.seal);
        if (matByName.mat_slime_gel) {
            matByName.mat_slime_gel.color.set(g);
            setDayEmissive(matByName.mat_slime_gel, g, 0.28);
            setNightEmissive(matByName.mat_slime_gel, g, 1.35);
        }
        if (matByName.mat_slime_bubble) {
            matByName.mat_slime_bubble.color.set(b);
            setDayEmissive(matByName.mat_slime_bubble, b, 0.42);
            setNightEmissive(matByName.mat_slime_bubble, b, 1.65);
        }
    });

    // Outer wide-mouth apothecary glass jar
    const glassProfile = [
        [0, 0],
        [L.rBase * 0.90, 0],
        [L.rBase, 0.012 * S],
        [L.rBelly * 0.94, L.bodyH * 0.14],
        [L.rBelly, L.bodyH * 0.43],
        [L.rBelly * 0.94, L.bodyH * 0.72],
        [L.rShoulder * 0.88, L.bodyH * 0.88],
        [L.rNeck, neckBaseY],
        [L.rNeck, neckTopY],
        [L.rRim, neckTopY + L.lipH * 0.35],
        [L.rRim, rimTopY - 0.004 * S],
        [L.rRim * 0.90, rimTopY],
        [L.rNeck * 0.86, rimTopY],
        [L.rNeck * 0.86, neckBaseY]
    ];
    const glassGeo = makeLatheProfile(glassProfile, 22);
    const jarGlassMesh = markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false));
    animGroup.add(jarGlassMesh);
    glassGeo.dispose();

    // Opaque glossy inner slime gel volume (zero transparent-on-transparent flicker)
    const liqProfile = [[0, L.liqBotY]];
    const liqSteps = 10;
    for (let i = 0; i <= liqSteps; i++) {
        const y = L.liqBotY + (i / liqSteps) * (liqTopY - L.liqBotY);
        const r = Math.max(0.02 * S, evalOuterR(y) - L.wallThick);
        liqProfile.push([r, y]);
    }
    liqProfile.push([Math.max(0.015 * S, evalOuterR(liqTopY) - L.wallThick * 1.6), liqTopY + 0.006 * S]);
    liqProfile.push([0, liqTopY + 0.009 * S]);
    const liqGeo = makeLatheProfile(liqProfile, 18);
    animGroup.add(markNamedPart(makeMesh('jar_slime_gel_body', liqGeo, matSlime, false)));
    liqGeo.dispose();

    // Sculpted viscous slime meniscus domes crowning the gel surface
    const rSurface = Math.max(0.03 * S, evalOuterR(liqTopY) - L.wallThick * 1.4);
    for (const [idx, ox, oz, rDome, sy] of [
        [1, 0.0, 0.0, rSurface * 0.62, 0.34],
        [2, rSurface * 0.36, rSurface * 0.24, rSurface * 0.36, 0.42],
        [3, -rSurface * 0.34, -rSurface * 0.22, rSurface * 0.32, 0.38]
    ]) {
        const domeGeo = makeSmoothBlob(rDome, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleY: sy, seed: 11 + idx * 7 });
        const dome = makeMesh(`slime_meniscus_dome_${idx}`, domeGeo, matSlime, false);
        dome.position.set(ox, liqTopY + 0.002 * S, oz);
        animGroup.add(dome);
        domeGeo.dispose();
    }

    // Energy core pivot inside the slime gel holding glowing suspended bubbles
    const coreY = L.liqBotY + (liqTopY - L.liqBotY) * 0.52;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.2 }
    });

    const coreBlobGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleY: 1.15, seed: 42 });
    corePivot.add(markNamedPart(makeMesh('slime_core_nucleus', coreBlobGeo, matBubble, false)));
    coreBlobGeo.dispose();

    const bubbleBaseGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const bubbleSpecs = [
        [1, 0.044, 0.022, 0.030, 0.95],
        [2, -0.042, -0.018, 0.028, 0.80],
        [3, 0.024, -0.032, -0.040, 0.72],
        [4, -0.030, 0.036, -0.026, 0.88],
        [5, 0.052, -0.006, -0.018, 0.62],
        [6, -0.014, 0.048, 0.034, 0.58]
    ];
    for (const [bi, bx, by, bz, bs] of bubbleSpecs) {
        const bub = makeMesh(`slime_bubble_${bi}`, bubbleBaseGeo, matBubble, false);
        const clampedY = Math.max(L.liqBotY + 0.022 * S - coreY, Math.min(liqTopY - 0.014 * S - coreY, by * S));
        bub.position.set(bx * S, clampedY, bz * S);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleBaseGeo.dispose();

    // Oversized chunky cork stopper sealing the wide mouth
    const corkGeo = makeLatheProfile([
        [0, neckBaseY + L.neckH * 0.25],
        [L.rNeck * 0.84, neckBaseY + L.neckH * 0.25],
        [L.rNeck * 0.90, rimTopY],
        [L.rNeck * 1.04, rimTopY + L.lidH * 0.22],
        [L.rNeck * 1.06, corkTopY - 0.010 * S],
        [L.rNeck * 0.94, corkTopY],
        [0, corkTopY]
    ], 18);
    const corkMesh = markNamedPart(makeMesh('jar_cork_stopper', corkGeo, matCork));
    animGroup.add(corkMesh);
    corkGeo.dispose();

    // Wax seal medallion crowning the cork + circular stamped decal
    const rWaxSeal = L.rNeck * 0.56;
    const waxGeo = makeLatheProfile([
        [0, corkTopY - 0.004 * S],
        [rWaxSeal * 1.08, corkTopY - 0.004 * S],
        [rWaxSeal * 1.04, corkTopY + 0.010 * S],
        [rWaxSeal * 0.92, corkTopY + 0.014 * S],
        [0, corkTopY + 0.014 * S]
    ], 16);
    const waxSealMesh = markNamedPart(makeMesh('jar_cork_wax_seal', waxGeo, matWax));
    animGroup.add(waxSealMesh);
    waxGeo.dispose();

    mountSurfaceDecal('jar_cork_seal_decal', waxSealMesh, matSealDecal, [rWaxSeal * 1.62, rWaxSeal * 1.62], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    // Playful overflow slime drips oozing from under the cork rim down the front-right shoulder
    for (const [dIdx, azDeg, dropLen, rTube] of [
        [1, 34, L.bodyH * 0.34, 0.012 * S],
        [2, 52, L.bodyH * 0.20, 0.009 * S]
    ]) {
        const az = (azDeg * Math.PI) / 180;
        const sx = Math.sin(az);
        const cz = Math.cos(az);
        const dripPts = [];
        const dripRadii = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const y = rimTopY + 0.002 * S - t * (L.lipH + L.neckH + dropLen);
            const r = evalOuterR(y) + rTube * 0.72 + 0.003 * S;
            dripPts.push([sx * r, y, cz * r]);
            dripRadii.push(rTube * (0.65 + 0.55 * Math.sin(t * Math.PI) + (t > 0.8 ? 0.35 : 0)));
        }
        const dripGeo = makeTaperedTube(dripPts, dripRadii, 12, 8);
        animGroup.add(markNamedPart(makeMesh(`slime_rim_drip_${dIdx}`, dripGeo, matSlime, false)));
        dripGeo.dispose();
    }

    // Front curved parchment label plate + high-res apothecary canvas decal (+Z)
    const labelCenterY = L.bodyH * 0.46;
    const labelW = L.rBelly * 1.18;
    const labelH = Math.min(L.bodyH * 0.44, 0.135 * S);
    const labelCurvX = 1.0 / (L.rBelly + 0.012 * S);
    const labelPlateGeo = makeCurvedPatch(labelW, labelH, 0.007 * S, labelCurvX, 0.35, { segX: 10, segY: 6 });
    const labelPlateMesh = markNamedPart(makeMesh('jar_front_label_plate', labelPlateGeo, matParchment));
    labelPlateMesh.position.set(0, labelCenterY, evalOuterR(labelCenterY) + 0.005 * S);
    animGroup.add(labelPlateMesh);
    labelPlateGeo.dispose();

    mountSurfaceDecal('jar_front_label_decal', labelPlateMesh, matLabelDecal, [labelW * 0.90, labelH * 0.88], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // Back-side embossed apothecary measurement graduation ticks (-Z for back_34 detail)
    for (let i = 0; i < 4; i++) {
        const ty = L.bodyH * (0.24 + i * 0.16);
        const tickW = (i % 2 === 0 ? 0.056 : 0.036) * S;
        const tickGeo = makeRoundedBox(tickW, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.2);
        const tickMesh = makeMesh(`jar_back_grad_tick_${i + 1}`, tickGeo, matBrass);
        tickMesh.position.set(0, ty, -(evalOuterR(ty) + 0.004 * S));
        animGroup.add(tickMesh);
        tickGeo.dispose();
    }

    // Structure knob: vintage apothecary brass wire bail clasp, base foot collar, twine & hanging tag
    if (hasBailAndTag) {
        const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBase * 1.08, 0],
            [L.rBase * 1.12, 0.022 * S],
            [L.rBase * 1.02, 0.026 * S],
            [L.rBase * 0.92, 0.016 * S],
            [0, 0.010 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('jar_base_brass_ring', footRingGeo, matBrass)));
        footRingGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const rv = makeMesh(`jar_base_rivet_${i + 1}`, rivetGeo, matBrass);
            rv.position.set(Math.cos(a) * L.rBase * 1.10, 0.013 * S, Math.sin(a) * L.rBase * 1.10);
            animGroup.add(rv);
        }
        rivetGeo.dispose();

        // Brass wire collar encircling the jar neck
        const collarY = neckBaseY + L.neckH * 0.62;
        const rCollar = L.rNeck + 0.008 * S;
        const neckRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rNeck + 0.002 * S, collarY - 0.007 * S],
            [rCollar + 0.004 * S, collarY - 0.005 * S],
            [rCollar + 0.004 * S, collarY + 0.005 * S],
            [L.rNeck + 0.002 * S, collarY + 0.007 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('jar_neck_wire_ring', neckRingGeo, matBrass)));
        neckRingGeo.dispose();

        // Left & right brass hinge knuckles for the wire bail
        const knuckleGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.3);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const lug = makeMesh(`jar_bail_hinge_${side}`, knuckleGeo, matBrass);
            lug.position.set(sgn * (rCollar + 0.006 * S), collarY, 0);
            animGroup.add(lug);
        }
        knuckleGeo.dispose();

        // Over-top wire bail arch spanning from left hinge over cork crown to right hinge
        const bailPts = [];
        const bailSteps = 12;
        const rBailX = rCollar + 0.012 * S;
        const bailTopY = corkTopY + 0.032 * S;
        for (let i = 0; i <= bailSteps; i++) {
            const t = i / bailSteps;
            const ang = t * Math.PI;
            const bx = Math.cos(ang) * rBailX;
            const by = collarY + Math.sin(ang) * (bailTopY - collarY);
            bailPts.push([bx, by, 0]);
        }
        const bailGeo = makeTaperedTube(bailPts, 0.0065 * S, 14, 8);
        animGroup.add(markNamedPart(makeMesh('jar_wire_bail_arch', bailGeo, matBrass)));
        bailGeo.dispose();

        // Rear brass toggle latch on -Z (keeps +Z label unobstructed and enriches back_34)
        const claspLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.038 * S, 0.012 * S, 0.004 * S, 1, 2.4));
        const claspLever = makeMesh('jar_rear_bail_clasp', claspLeverGeo, matBrass);
        claspLever.position.set(0, collarY - 0.012 * S, -(rCollar + 0.010 * S));
        claspLever.rotation.x = 0.18;
        animGroup.add(claspLever);
        claspLeverGeo.dispose();

        // Rustic twine wrap around the lower neck
        const twineGeo = wrapRibbonOnSurface(
            () => L.rNeck + 0.005 * S,
            neckBaseY + 0.004 * S,
            neckBaseY + L.neckH * 0.44,
            { turns: 2.2, samples: 28, thickness: 0.007 * S, width: 0.011 * S, embed: 0.001 * S, profile: 'round' }
        );
        animGroup.add(markNamedPart(makeMesh('jar_neck_twine', twineGeo, matTwine)));
        twineGeo.dispose();

        // Hanging parchment specimen tag staggered at -52 deg, strictly outside max belly radius
        const tagAz = (-52 * Math.PI) / 180;
        const tSin = Math.sin(tagAz);
        const tCos = Math.cos(tagAz);
        const tagTopY = L.bodyH * 0.68;
        const tagBotY = L.bodyH * 0.44;
        const rMaxTagSpan = Math.max(evalOuterR(tagTopY), evalOuterR((tagTopY + tagBotY) * 0.5), evalOuterR(tagBotY));
        const rTag = rMaxTagSpan + 0.012 * S;

        const cordGeo = makeTaperedTube([
            [tSin * (L.rNeck + 0.006 * S), neckBaseY + L.neckH * 0.28, tCos * (L.rNeck + 0.006 * S)],
            [tSin * (rTag + 0.004 * S), L.bodyH * 0.84, tCos * (rTag + 0.004 * S)],
            [tSin * rTag, tagTopY, tCos * rTag]
        ], 0.0038 * S, 8, 6);
        animGroup.add(makeMesh('jar_tag_cord', cordGeo, matTwine));
        cordGeo.dispose();

        const tagCardGeo = makeRoundedBox(0.052 * S, tagTopY - tagBotY, 0.008 * S, 0.003 * S, 1, 2.3);
        const tagCard = markNamedPart(makeMesh('jar_hanging_tag', tagCardGeo, matParchment));
        tagCard.position.set(tSin * rTag, (tagTopY + tagBotY) * 0.5, tCos * rTag);
        tagCard.rotation.set(0.04, tagAz, (rand() - 0.5) * 0.06);
        animGroup.add(tagCard);
        tagCardGeo.dispose();

        const tagWaxGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        const tagWax = makeMesh('jar_tag_wax_dot', tagWaxGeo, matWax);
        tagWax.position.set(tSin * (rTag + 0.005 * S), tagTopY - 0.014 * S, tCos * (rTag + 0.005 * S));
        tagWax.scale.set(1.0, 1.0, 0.45);
        animGroup.add(tagWax);
        tagWaxGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_slime_jar_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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