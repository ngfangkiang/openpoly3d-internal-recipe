// Asset: collector_glass_flask | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Sub-Category: alchemical_vessel
// Multi-layer collector glass flask with opaque elixir, cork harness, brass cradle, parchment decal tag, and orbiting specimen core.

export const meta = {
    id: 'collector_glass_flask',
    name: 'Collector Glass Flask',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.30,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'consumable_potion', 'alchemical_specimen'],
    sceneTags: ['flask', 'glass', 'collector', 'potion', 'alchemy', 'specimen', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.35, max: 0.88, step: 0.05 },
        hasBrassCradle: { type: 'boolean', group: 'structure', default: true },
        hasSpecimenCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Collector Elixir Hero',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.74, hasBrassCradle: true, hasSpecimenCore: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Sample Vial',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.42, hasBrassCradle: false, hasSpecimenCore: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Archivist Flask',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, hasBrassCradle: true, hasSpecimenCore: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Brew',
            values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.78, hasBrassCradle: true, hasSpecimenCore: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Caged Crimson Draught',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.62, hasBrassCradle: true, hasSpecimenCore: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: [
        'alchemist_specimen_rack',
        'brass_apothecary_scale',
        'arcane_crystal_phial',
        'velvet_curio_display_tray'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeOffsetGroup, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.88, 0.74);
    const hasBrassCradle = options.hasBrassCradle !== undefined ? Boolean(options.hasBrassCradle) : true;
    const hasSpecimenCore = options.hasSpecimenCore !== undefined ? Boolean(options.hasSpecimenCore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasBrassCradle, hasSpecimenCore, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: {
            liquid: '#2F81F7',
            core: '#7BE8FF',
            brass: '#B8C4D0',
            leather: '#4E3828',
            cork: '#9C6B3F',
            wax: '#2F6FD6',
            labelCode: 'SPEC. 019'
        },
        epic: {
            liquid: '#8F5BF2',
            core: '#D8A8FF',
            brass: '#D4A24C',
            leather: '#5A3A22',
            cork: '#946238',
            wax: '#C93B4B',
            labelCode: 'SPEC. 047'
        },
        legendary: {
            liquid: '#FF6A2B',
            core: '#FFE066',
            brass: '#E2B24E',
            leather: '#472B1C',
            cork: '#82512C',
            wax: '#9E233A',
            labelCode: 'SPEC. 099'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        rBase: 0.102 * S,
        rBelly: 0.156 * S,
        bodyH: 0.286 * S,
        neckH: 0.108 * S,
        rNeck: 0.048 * S,
        rLip: 0.064 * S,
        corkTopH: 0.064 * S,
        glassWall: 0.014 * S,
        rRingInner: 0.194 * S,
        rRingTube: 0.0085 * S,
        rSeal: 0.019 * S,
        tagW: 0.072 * S,
        tagH: 0.094 * S,
        tagD: 0.009 * S
    });

    const matGlass = makeMat('mat_flask_glass', 'glass_clear', {
        color: '#D8F4FF',
        roughness: 0.08,
        metalness: 0.14,
        transparent: true,
        opacity: 0.36,
        side: THREE.FrontSide,
        depthWrite: false,
        renderOrder: 6
    });
    const matLiquid = makeMat('mat_flask_liquid', 'emissive_core', {
        color: liqHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: liqHex,
        emissiveIntensity: nightMode ? 1.32 : 0.30,
        dayEmissive: liqHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: liqHex,
        nightEmissiveIntensity: 1.32,
        nightUseAccent: true
    });
    const matMeniscus = makeMat('mat_flask_meniscus', 'emissive_core', {
        color: coreHex,
        roughness: 0.10,
        metalness: 0.12,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    const matSpecimen = makeMat('mat_flask_specimen', 'emissive_core', {
        color: coreHex,
        roughness: 0.10,
        metalness: 0.24,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.48,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matCork = makeMat('mat_flask_cork', 'wood_natural', {
        color: pal.cork,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cork',
        aoMode: 'warm'
    });
    const matLeather = makeMat('mat_flask_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'leather',
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_flask_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matRing = makeMat('mat_flask_ring', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matIron = makeMat('mat_flask_iron', 'secondary_trim', {
        color: '#3A414A',
        roughness: 0.38,
        metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matParchment = makeMat('mat_flask_parchment', 'primary_surface', {
        color: '#F2E5C8',
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'cloth',
        aoMode: 'warm'
    });
    const matWax = makeMat('mat_flask_wax', 'cloth_accent', {
        color: pal.wax,
        roughness: 0.44,
        metalness: 0.04,
        aoMode: 'warm'
    });

    const matTagDecal = makeCanvasDecal('mat_flask_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F5E9CE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.strokeStyle = '#B8893A';
        ctx.lineWidth = 4;
        ctx.strokeRect(34, 34, w - 68, h - 68);
        ctx.fillStyle = '#3A281A';
        ctx.font = 'bold 40px serif';
        ctx.textAlign = 'center';
        ctx.fillText('ARCHIVE', w * 0.5, 108, w - 100);
        ctx.strokeStyle = '#8B5A32';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.50, 74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.wax;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.50 - 52);
        ctx.lineTo(w * 0.5 + 34, h * 0.50 + 26);
        ctx.lineTo(w * 0.5 - 34, h * 0.50 + 26);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#3A281A';
        ctx.font = 'bold 34px monospace';
        ctx.fillText(pal.labelCode, w * 0.5, h - 98, w - 100);
        ctx.font = '24px serif';
        ctx.fillStyle = '#6E4726';
        ctx.fillText('DISTILLED', w * 0.5, h - 56, w - 100);
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.02, transparent: true });

    const matSealDecal = makeCanvasDecal('mat_flask_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.wax;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F6D28B';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFE4A8';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const r = i % 2 === 0 ? w * 0.24 : w * 0.10;
            const px = w * 0.5 + Math.cos(a) * r;
            const py = h * 0.5 + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.12, transparent: true, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const lHex = rHex(applied.accentColor, p.liquid);
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_flask_brass) matByName.mat_flask_brass.color.set(p.brass);
        if (matByName.mat_flask_ring) matByName.mat_flask_ring.color.set(p.brass);
        if (matByName.mat_flask_leather) matByName.mat_flask_leather.color.set(p.leather);
        if (matByName.mat_flask_cork) matByName.mat_flask_cork.color.set(p.cork);
        if (matByName.mat_flask_wax) matByName.mat_flask_wax.color.set(p.wax);
        if (matByName.mat_flask_liquid) {
            matByName.mat_flask_liquid.color.set(lHex);
            setDayEmissive(matByName.mat_flask_liquid, lHex, 0.30);
            setNightEmissive(matByName.mat_flask_liquid, lHex, 1.32);
        }
        if (matByName.mat_flask_meniscus) {
            matByName.mat_flask_meniscus.color.set(cHex);
            setDayEmissive(matByName.mat_flask_meniscus, cHex, 0.42);
            setNightEmissive(matByName.mat_flask_meniscus, cHex, 1.50);
        }
        if (matByName.mat_flask_specimen) {
            matByName.mat_flask_specimen.color.set(cHex);
            setDayEmissive(matByName.mat_flask_specimen, cHex, 0.48);
            setNightEmissive(matByName.mat_flask_specimen, cHex, 1.65);
        }
    });

    const evalOuterR = (y) => {
        if (y <= 0) return L.rBase;
        if (y < L.bodyH) {
            const u = y / L.bodyH;
            const baseLine = L.rBase * (1 - u) + L.rNeck * u;
            const peakBase = L.rBase * 0.59 + L.rNeck * 0.41;
            const bulge = Math.sin(Math.pow(u, 0.78) * Math.PI);
            return baseLine + (L.rBelly - peakBase) * bulge;
        }
        const ny = (y - L.bodyH) / L.neckH;
        if (ny <= 0.76) return L.rNeck;
        const flareU = Math.min(1, (ny - 0.76) / 0.24);
        return L.rNeck + (L.rLip - L.rNeck) * flareU;
    };

    const glassPts = [[0, 0], [L.rBase, 0]];
    for (let k = 1; k <= 14; k++) {
        const y = (k / 14) * L.bodyH;
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeck, L.bodyH + L.neckH * 0.76],
        [L.rLip, L.bodyH + L.neckH * 0.94],
        [L.rLip, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH]
    );
    const glassGeo = makeLatheProfile(glassPts, 20);
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const baseFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 1.03, 0], [L.rBase * 1.05, 0.012 * S],
        [L.rBase * 0.92, 0.014 * S], [0, 0.010 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('flask_base_foot', baseFootGeo, matIron)));
    baseFootGeo.dispose();

    const liqBotY = 0.016 * S;
    const liqTopY = liqBotY + (L.bodyH - 0.038 * S) * fillRatio;
    const liqPts = [[0, liqBotY]];
    for (let k = 0; k <= 10; k++) {
        const y = liqBotY + (k / 10) * (liqTopY - liqBotY);
        liqPts.push([Math.max(0.014 * S, evalOuterR(y) - L.glassWall), y]);
    }
    liqPts.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = Math.max(0.018 * S, evalOuterR(liqTopY) - L.glassWall * 1.04);
    const meniscusGeo = makeLatheProfile([
        [0, liqTopY - 0.002 * S],
        [rMeniscus, liqTopY - 0.002 * S],
        [rMeniscus, liqTopY + 0.005 * S],
        [rMeniscus * 0.84, liqTopY + 0.002 * S],
        [0, liqTopY + 0.002 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('flask_liquid_meniscus', meniscusGeo, matMeniscus, false)));
    meniscusGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const bubbleSpecs = [
        [1, 0.036, 0.30, 0.026, 1.05],
        [2, -0.042, 0.48, -0.022, 0.88],
        [3, 0.018, 0.66, -0.034, 0.72],
        [4, -0.022, 0.24, 0.038, 0.92],
        [5, 0.046, 0.54, -0.010, 0.64]
    ];
    for (const [bi, bx, byFrac, bz, bs] of bubbleSpecs) {
        const by = Math.min(liqTopY - 0.016 * S, liqBotY + (liqTopY - liqBotY) * byFrac);
        const maxBubR = Math.max(0.010 * S, evalOuterR(by) - L.glassWall - 0.018 * S);
        const distXZ = Math.hypot(bx * S, bz * S);
        const clampRatio = distXZ > maxBubR ? maxBubR / distXZ : 1.0;
        const bub = makeMesh(`flask_elixir_bubble_${bi}`, bubbleGeo, matMeniscus, false);
        bub.position.set(bx * S * clampRatio, by, bz * S * clampRatio);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const corkBaseY = L.bodyH + L.neckH * 0.44;
    const corkTopY = L.bodyH + L.neckH + L.corkTopH;
    const corkGeo = makeLatheProfile([
        [0, corkBaseY],
        [L.rNeck * 0.80, corkBaseY],
        [L.rNeck * 0.88, L.bodyH + L.neckH],
        [L.rNeck * 1.12, corkTopY - 0.008 * S],
        [L.rNeck * 1.02, corkTopY],
        [0, corkTopY + 0.004 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.004 * S],
        [L.rNeck * 0.84, corkTopY - 0.004 * S],
        [L.rNeck * 0.86, corkTopY + 0.010 * S],
        [L.rNeck * 0.48, corkTopY + 0.022 * S],
        [0, corkTopY + 0.024 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('flask_cork_cap', corkCapGeo, matBrass)));
    corkCapGeo.dispose();

    const pullRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 6, 14);
    const pullRing = makeMesh('flask_cork_pull_ring', pullRingGeo, matBrass);
    pullRing.position.set(0, corkTopY + 0.034 * S, 0);
    pullRing.rotation.set(0.22, 0.35, 0);
    animGroup.add(pullRing);
    pullRingGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.016 * S],
        [L.rLip * 1.08, L.bodyH + L.neckH - 0.010 * S],
        [L.rLip * 1.08, L.bodyH + L.neckH + 0.008 * S],
        [L.rNeck * 0.88, L.bodyH + L.neckH + 0.008 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('flask_lip_rim', lipRimGeo, matBrass)));
    lipRimGeo.dispose();

    const leatherWrapGeo = makeLatheProfile([
        [L.rNeck * 0.98, L.bodyH + 0.014 * S],
        [L.rNeck * 1.24, L.bodyH + 0.018 * S],
        [L.rNeck * 1.24, L.bodyH + 0.064 * S],
        [L.rNeck * 0.98, L.bodyH + 0.068 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('flask_neck_leather', leatherWrapGeo, matLeather)));
    leatherWrapGeo.dispose();

    const neckBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.3));
    const neckBuckle = makeMesh('flask_neck_buckle', neckBuckleGeo, matBrass);
    neckBuckle.position.set(0, L.bodyH + 0.041 * S, L.rNeck * 1.26);
    animGroup.add(neckBuckle);
    neckBuckleGeo.dispose();

    for (const [gi, gyFrac] of [[1, 0.34], [2, 0.66]]) {
        const gy = L.bodyH * gyFrac;
        const gr = evalOuterR(gy) + 0.002 * S;
        const gradRingGeo = new THREE.TorusGeometry(gr, 0.0032 * S, 6, 20);
        const gradRing = makeMesh(`flask_graduation_ring_${gi}`, gradRingGeo, matBrass);
        gradRing.rotation.x = Math.PI * 0.5;
        gradRing.position.y = gy;
        animGroup.add(gradRing);
        gradRingGeo.dispose();
    }

    if (hasBrassCradle) {
        const cradleBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBase + 0.018 * S, 0],
            [L.rBase + 0.022 * S, 0.024 * S],
            [L.rBase + 0.010 * S, 0.032 * S],
            [L.rBase - 0.006 * S, 0.028 * S],
            [0, 0.012 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('flask_cradle_base', cradleBaseGeo, matBrass)));
        cradleBaseGeo.dispose();

        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rNeck * 1.02, L.bodyH - 0.004 * S],
            [L.rNeck * 1.34, L.bodyH + 0.002 * S],
            [L.rNeck * 1.34, L.bodyH + 0.020 * S],
            [L.rNeck * 1.02, L.bodyH + 0.024 * S]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('flask_cradle_collar', collarGeo, matBrass)));
        collarGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.024 * S, 0.006 * S, 2, 2.4));

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const cs = Math.cos(ang);
            const sn = Math.sin(ang);

            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.020 * S + (k / 8) * (L.bodyH - 0.008 * S);
                const r = evalOuterR(y) + 0.011 * S;
                ribPts.push([cs * r, y, sn * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 12, 6, { profile: 'strap', aspect: 1.4 });
            animGroup.add(makeMesh(`flask_cradle_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();

            const rClaw = L.rBase + 0.024 * S;
            const claw = makeMesh(`flask_cradle_claw_${i + 1}`, clawGeo, matIron);
            claw.position.set(cs * rClaw, 0.016 * S, sn * rClaw);
            claw.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(claw);

            const rivet = makeMesh(`flask_collar_rivet_${i + 1}`, rivetGeo, matIron);
            rivet.position.set(cs * L.rNeck * 1.34, L.bodyH + 0.011 * S, sn * L.rNeck * 1.34);
            animGroup.add(rivet);
        }
        rivetGeo.dispose();
        clawGeo.dispose();

        const handlePts = [
            [L.rNeck * 1.24, L.bodyH + 0.012 * S, 0],
            [L.rBelly + 0.032 * S, L.bodyH * 0.88, 0],
            [L.rBelly + 0.046 * S, L.bodyH * 0.62, 0],
            [L.rBelly + 0.028 * S, L.bodyH * 0.40, 0],
            [evalOuterR(L.bodyH * 0.34) + 0.006 * S, L.bodyH * 0.34, 0]
        ];
        const handleGeo = makeTaperedTube(handlePts, [0.007 * S, 0.009 * S, 0.010 * S, 0.009 * S, 0.007 * S], 14, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('flask_side_handle', handleGeo, matBrass)));
        handleGeo.dispose();

        const tagCenterY = L.bodyH * 0.54;
        const tagYBot = tagCenterY - L.tagH * 0.5;
        const tagYTop = tagCenterY + L.tagH * 0.5;
        let maxSpanOuterR = 0;
        for (let k = 0; k <= 8; k++) {
            const sy = tagYBot + (k / 8) * (tagYTop - tagYBot);
            maxSpanOuterR = Math.max(maxSpanOuterR, evalOuterR(sy));
        }
        const tagZ = maxSpanOuterR + 0.016 * S;

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 2, 2.3);
        const tagMesh = markNamedPart(makeMesh('flask_collector_tag', tagGeo, matParchment));
        tagMesh.position.set(0, tagCenterY, tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('flask_tag_label_decal', tagMesh, matTagDecal, [L.tagW * 0.86, L.tagH * 0.86], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const cordPts = [
            [0, L.bodyH + 0.016 * S, L.rNeck * 1.28],
            [0, L.bodyH * 0.90, evalOuterR(L.bodyH * 0.90) + 0.022 * S],
            [0, L.bodyH * 0.78, Math.max(evalOuterR(L.bodyH * 0.78) + 0.020 * S, tagZ)],
            [0, tagYTop - 0.004 * S, tagZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0036 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('flask_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const sealGeo = makeLatheProfile([
            [0, -0.004 * S],
            [L.rSeal, -0.004 * S],
            [L.rSeal * 1.04, 0.002 * S],
            [L.rSeal * 0.92, 0.006 * S],
            [0, 0.006 * S]
        ], 14);
        sealGeo.rotateX(Math.PI * 0.5);
        const sealMesh = markNamedPart(makeMesh('flask_wax_seal', sealGeo, matWax));
        sealMesh.position.set(-L.tagW * 0.28, tagYTop - 0.012 * S, tagZ + L.tagD * 0.5 + 0.002 * S);
        animGroup.add(sealMesh);
        sealGeo.dispose();

        mountSurfaceDecal('flask_wax_seal_decal', sealMesh, matSealDecal, [L.rSeal * 1.65, L.rSeal * 1.65], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045
        });

        const backPlaqueY = L.bodyH * 0.50;
        const backPlaqueZ = -(evalOuterR(backPlaqueY) + 0.014 * S);
        const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.036 * S, 0.010 * S, 0.004 * S, 2, 2.3));
        const backPlaque = makeMesh('flask_back_plaque', backPlaqueGeo, matBrass);
        backPlaque.position.set(0, backPlaqueY, backPlaqueZ);
        animGroup.add(backPlaque);
        backPlaqueGeo.dispose();
    }

    if (hasSpecimenCore) {
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyH * 0.44, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
        });

        const rawCrystalGeo = new THREE.OctahedronGeometry(0.038 * S, 0);
        rawCrystalGeo.scale(0.78, 1.38, 0.78);
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystalGeo));
        const crystalMesh = markNamedPart(makeMesh('flask_specimen_crystal', crystalGeo, matSpecimen, false));
        crystalMesh.userData.allowFloat = true;
        corePivot.add(crystalMesh);
        crystalGeo.dispose();

        const rawShardGeo = new THREE.OctahedronGeometry(0.013 * S, 0);
        rawShardGeo.scale(0.7, 1.35, 0.7);
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(rawShardGeo));
        for (const [si, sx, sy, sz, rx] of [
            [1, 0.048 * S, 0.022 * S, 0.018 * S, 0.35],
            [2, -0.046 * S, -0.020 * S, -0.022 * S, -0.40]
        ]) {
            const shard = makeMesh(`flask_specimen_shard_${si}`, shardGeo, matSpecimen, false);
            shard.position.set(sx, sy, sz);
            shard.rotation.set(rx, si * 1.1, 0.25);
            shard.userData.allowFloat = true;
            corePivot.add(shard);
        }
        shardGeo.dispose();

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyH * 0.46, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.28, 0, -0.18], pos: [0, 0, 0] });

        const orbitRingGeo = new THREE.TorusGeometry(L.rRingInner, L.rRingTube, 8, 28);
        orbitRingGeo.rotateX(Math.PI * 0.5);
        const orbitRing = markNamedPart(makeMesh('flask_astrolabe_ring', orbitRingGeo, matRing));
        orbitRing.userData.allowFloat = true;
        ring1Offset.add(orbitRing);
        orbitRingGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const pa = (i * Math.PI) * 0.5;
            const pip = makeMesh(`flask_ring_marker_${i + 1}`, pipGeo, matMeniscus, false);
            pip.position.set(Math.cos(pa) * L.rRingInner, 0, Math.sin(pa) * L.rRingInner);
            pip.userData.allowFloat = true;
            ring1Offset.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.50, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, {
        name: 'col_flask_main',
        type: 'capsule',
        axis: 'y',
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