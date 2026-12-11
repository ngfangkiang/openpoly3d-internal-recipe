// Asset: isometric_potion_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'isometric_potion_bottle',
    name: 'Isometric Potion Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['potion', 'bottle', 'isometric', 'flask', 'loot', 'pickup', 'alchemy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        potionType: { type: 'select', group: 'style', default: 'ruby_health', options: ['ruby_health', 'sapphire_mana', 'emerald_stamina', 'amethyst_arcane'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.42, max: 0.88, step: 0.06 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        hasCageAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ruby Health Elixir', values: { potionType: 'ruby_health', accentColor: '', fillRatio: 0.74, bodyHeight: 0.30, hasCageAndTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stamina Vial', values: { potionType: 'emerald_stamina', accentColor: '', fillRatio: 0.48, bodyHeight: 0.24, hasCageAndTag: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Arcane Flask', values: { potionType: 'amethyst_arcane', accentColor: '', fillRatio: 0.88, bodyHeight: 0.36, hasCageAndTag: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Mana Draught', values: { potionType: 'sapphire_mana', accentColor: '#00E5FF', fillRatio: 0.78, bodyHeight: 0.32, hasCageAndTag: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Amber Tonic', values: { potionType: 'ruby_health', accentColor: '#FF9E2C', fillRatio: 0.66, bodyHeight: 0.34, hasCageAndTag: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'alchemist_workbench_table', 'arcane_spellbook_tome', 'crystal_mana_shard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const potionType = pick(options.potionType, ['ruby_health', 'sapphire_mana', 'emerald_stamina', 'amethyst_arcane'], 'ruby_health');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.42, 0.88, 0.74);
    const bodyHeight = clamp(options.bodyHeight, 0.24, 0.38, 0.30);
    const hasCageAndTag = options.hasCageAndTag !== undefined ? Boolean(options.hasCageAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ potionType, accentColor, fillRatio, bodyHeight, hasCageAndTag, nightMode, scale: S });

    const PALETTES = {
        ruby_health: { rarity: 'epic', liquid: '#E63956', foam: '#FF8FA3', metal: '#D4A24C', wax: '#B8293D', glyph: 'HP' },
        sapphire_mana: { rarity: 'rare', liquid: '#2F81F7', foam: '#7CE4FF', metal: '#B8C4D0', wax: '#2359B8', glyph: 'MP' },
        emerald_stamina: { rarity: 'uncommon', liquid: '#2EB872', foam: '#8CF0B5', metal: '#C69C52', wax: '#267A4B', glyph: 'SP' },
        amethyst_arcane: { rarity: 'legendary', liquid: '#9B5DE5', foam: '#DFB2FF', metal: '#E6B84C', wax: '#6E2FA8', glyph: 'ARC' }
    };
    const pal = PALETTES[potionType] || PALETTES.ruby_health;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const foamHex = resolveHex(accentColor, pal.foam);

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: pal.rarity
    });

    const bodyH = bodyHeight * S;
    const neckH = 0.095 * S;
    const liqBottomY = 0.016 * S;
    const liqTopY = liqBottomY + (bodyH - 0.036 * S) * fillRatio;

    const L = strictLayout({
        S,
        rBelly: 0.148 * S,
        rBase: 0.096 * S,
        rNeck: 0.048 * S,
        bodyH,
        neckH,
        neckTopY: bodyH + neckH,
        corkH: 0.068 * S,
        glassWall: 0.011 * S,
        liqBottomY,
        liqTopY,
        coreY: (liqBottomY + liqTopY) * 0.5,
        rSeal: 0.022 * S
    });

    const matGlass = makeMat('mat_potion_glass', 'glass_clear', {
        color: '#DCF4FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false, renderOrder: 6
    });
    const matLiquid = makeMat('mat_potion_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.06,
        transparent: false, depthWrite: true,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.30,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matMeniscus = makeMat('mat_potion_meniscus', 'emissive_core', {
        color: foamHex, roughness: 0.10, metalness: 0.08,
        transparent: false, depthWrite: true,
        emissive: foamHex, emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: foamHex, dayEmissiveIntensity: 0.42,
        nightEmissive: foamHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCork = makeMat('mat_potion_cork', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.86, metalness: 0.0,
        microTexture: true, microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_potion_leather', 'secondary_trim', {
        color: '#5A3A22', roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'leather'
    });
    const matBrass = makeMat('mat_potion_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matParchment = makeMat('mat_potion_parchment', 'cloth_accent', {
        color: '#F4E6C8', roughness: 0.84, metalness: 0.0
    });
    const matWax = makeMat('mat_potion_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.40, metalness: 0.04
    });

    const matTagDecal = makeCanvasDecal('mat_potion_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#9C6B3F';
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        ctx.fillStyle = pal.wax;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.38, w * 0.17, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.45, h * 0.34, w * 0.045, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#4A2E19';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.glyph, w * 0.5, h * 0.68, w * 0.72);

        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.82);
        ctx.lineTo(w * 0.76, h * 0.82);
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0, alphaTest: 0.25 });

    const matSealDecal = makeCanvasDecal('mat_potion_seal_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.wax;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F7D78C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 - Math.PI * 0.5;
            const r = i % 2 === 0 ? w * 0.26 : w * 0.10;
            const px = w * 0.5 + Math.cos(ang) * r;
            const py = h * 0.5 + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.06, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.potionType] || PALETTES.ruby_health;
        const g = rHex(applied.accentColor, p.liquid);
        const f = rHex(applied.accentColor, p.foam);
        if (matByName.mat_potion_brass) matByName.mat_potion_brass.color.set(p.metal);
        if (matByName.mat_potion_wax) matByName.mat_potion_wax.color.set(p.wax);
        if (matByName.mat_potion_liquid) {
            matByName.mat_potion_liquid.color.set(g);
            setDayEmissive(matByName.mat_potion_liquid, g, 0.30);
            setNightEmissive(matByName.mat_potion_liquid, g, 1.35);
        }
        if (matByName.mat_potion_meniscus) {
            matByName.mat_potion_meniscus.color.set(f);
            setDayEmissive(matByName.mat_potion_meniscus, f, 0.42);
            setNightEmissive(matByName.mat_potion_meniscus, f, 1.50);
        }
    });

    const outerCurvePts = [
        [L.rBase * 0.88, 0],
        [L.rBase, 0.014 * S],
        [L.rBelly * 0.86, L.bodyH * 0.20],
        [L.rBelly, L.bodyH * 0.44],
        [L.rBelly * 0.95, L.bodyH * 0.66],
        [L.rBelly * 0.72, L.bodyH * 0.84],
        [L.rNeck * 1.12, L.bodyH * 0.96],
        [L.rNeck, L.bodyH],
        [L.rNeck * 0.98, L.bodyH + L.neckH * 0.74],
        [L.rNeck * 1.32, L.bodyH + L.neckH * 0.90],
        [L.rNeck * 1.32, L.neckTopY]
    ];

    const evalOuterR = (y) => {
        if (y <= outerCurvePts[0][1]) return outerCurvePts[0][0];
        for (let i = 0; i < outerCurvePts.length - 1; i++) {
            const [r0, y0] = outerCurvePts[i];
            const [r1, y1] = outerCurvePts[i + 1];
            if (y <= y1) {
                const t = y1 > y0 ? (y - y0) / (y1 - y0) : 0;
                return r0 + (r1 - r0) * t;
            }
        }
        return outerCurvePts[outerCurvePts.length - 1][0];
    };

    const glassProfile = [
        [0, 0],
        ...outerCurvePts,
        [L.rNeck * 0.82, L.neckTopY],
        [L.rNeck * 0.82, L.bodyH + L.neckH * 0.44],
        [0, L.bodyH + L.neckH * 0.44]
    ];
    const glassGeo = makeLatheProfile(glassProfile, 22);
    animGroup.add(markNamedPart(makeMesh('potion_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqPts = [[0, L.liqBottomY]];
    const liqSteps = 8;
    for (let i = 0; i <= liqSteps; i++) {
        const y = L.liqBottomY + ((L.liqTopY - L.liqBottomY) * i) / liqSteps;
        const r = Math.max(0.015 * S, evalOuterR(y) - L.glassWall);
        liqPts.push([r, y]);
    }
    liqPts.push([0, L.liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('potion_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = Math.max(0.016 * S, evalOuterR(L.liqTopY) - L.glassWall * 1.04);
    const meniscusGeo = makeLatheProfile([
        [0, L.liqTopY - 0.002 * S],
        [rMeniscus * 0.84, L.liqTopY - 0.001 * S],
        [rMeniscus, L.liqTopY + 0.004 * S],
        [rMeniscus * 0.86, L.liqTopY + 0.006 * S],
        [0, L.liqTopY + 0.003 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('potion_liquid_meniscus', meniscusGeo, matMeniscus, false)));
    meniscusGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
    });

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.025 * S, 0)));
    corePivot.add(markNamedPart(makeMesh('potion_energy_core', coreGeo, matMeniscus, false)));
    coreGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const maxBubbleDy = Math.max(0.015 * S, (L.liqTopY - L.liqBottomY) * 0.36);
    for (const [bi, bx, byFrac, bz, bs] of [
        [1, 0.042, 0.38, 0.032, 1.0],
        [2, -0.046, 0.14, -0.028, 0.86],
        [3, 0.016, 0.62, -0.040, 0.72],
        [4, -0.024, -0.35, 0.042, 0.92],
        [5, 0.036, -0.22, -0.024, 0.68]
    ]) {
        const bub = makeMesh(`potion_elixir_bubble_${bi}`, bubbleGeo, matMeniscus, false);
        bub.position.set(bx * S, byFrac * maxBubbleDy, bz * S);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    const corkTiltX = (rand() - 0.5) * 0.04;
    const corkTiltZ = (rand() - 0.5) * 0.04;
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.42],
        [L.rNeck * 0.78, L.bodyH + L.neckH * 0.42],
        [L.rNeck * 0.94, L.neckTopY + 0.008 * S],
        [L.rNeck * 1.12, L.neckTopY + L.corkH * 0.86],
        [L.rNeck * 1.02, L.neckTopY + L.corkH],
        [0, L.neckTopY + L.corkH + 0.004 * S]
    ], 14);
    const corkMesh = markNamedPart(makeMesh('potion_cork_stopper', corkGeo, matCork));
    corkMesh.rotation.set(corkTiltX, 0, corkTiltZ);
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.neckTopY + L.corkH - 0.002 * S],
        [L.rNeck * 0.76, L.neckTopY + L.corkH - 0.002 * S],
        [L.rNeck * 0.66, L.neckTopY + L.corkH + 0.015 * S],
        [L.rNeck * 0.28, L.neckTopY + L.corkH + 0.022 * S],
        [0, L.neckTopY + L.corkH + 0.022 * S]
    ], 12));
    const corkCapMesh = makeMesh('potion_cork_cap', corkCapGeo, matBrass);
    corkCapMesh.rotation.set(corkTiltX, 0, corkTiltZ);
    animGroup.add(corkCapMesh);
    corkCapGeo.dispose();

    const pullRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.018 * S, 0.0042 * S, 8, 14));
    const pullRing = makeMesh('potion_cork_pull_ring', pullRingGeo, matBrass);
    pullRing.position.set(0, L.neckTopY + L.corkH + 0.032 * S, 0);
    animGroup.add(pullRing);
    pullRingGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.006 * S],
        [L.rNeck * 1.30, L.bodyH + 0.012 * S],
        [L.rNeck * 1.32, L.bodyH + 0.040 * S],
        [L.rNeck * 0.96, L.bodyH + 0.046 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('potion_neck_collar', neckCollarGeo, matBrass)));
    neckCollarGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.neckTopY - 0.014 * S],
        [L.rNeck * 1.38, L.neckTopY - 0.008 * S],
        [L.rNeck * 1.38, L.neckTopY + 0.006 * S],
        [L.rNeck * 0.88, L.neckTopY + 0.006 * S]
    ], 16));
    animGroup.add(makeMesh('potion_lip_rim', lipRimGeo, matBrass));
    lipRimGeo.dispose();

    const cordGeo = wrapRibbonOnSurface(
        (y) => evalOuterR(y) + 0.003 * S,
        L.bodyH + 0.044 * S,
        L.bodyH + L.neckH * 0.76,
        { turns: 2.5, samples: 28, thickness: 0.005 * S, width: 0.008 * S, embed: 0.001 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('potion_neck_cord', cordGeo, matLeather)));
    cordGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const stud = makeMesh(`potion_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(ang) * L.rNeck * 1.31, L.bodyH + 0.026 * S, Math.sin(ang) * L.rNeck * 1.31);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const waxSealGeo = makeLatheProfile([
        [0, 0], [L.rSeal * 0.92, 0], [L.rSeal, 0.005 * S], [L.rSeal * 0.86, 0.011 * S], [0, 0.011 * S]
    ], 14);
    waxSealGeo.rotateX(Math.PI * 0.5);
    const waxSealMesh = markNamedPart(makeMesh('potion_collar_wax_seal', waxSealGeo, matWax));
    waxSealMesh.position.set(0, L.bodyH + 0.026 * S, L.rNeck * 1.28);
    animGroup.add(waxSealMesh);
    waxSealGeo.dispose();

    mountSurfaceDecal('potion_seal_crest', waxSealMesh, matSealDecal, [L.rSeal * 1.56, L.rSeal * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    if (hasCageAndTag) {
        const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBase + 0.014 * S, 0], [L.rBase + 0.018 * S, 0.016 * S],
            [L.rBase + 0.010 * S, 0.026 * S], [L.rBase * 0.84, 0.026 * S], [0, 0.010 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('potion_base_ring', footRingGeo, matBrass)));
        footRingGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.018 * S + (k / 8) * (L.bodyH + 0.008 * S);
                const r = evalOuterR(y) + 0.008 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`potion_cage_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();
        }

        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const c = Math.cos(ang), s = Math.sin(ang);
            const clawPts = [];
            for (let k = 0; k <= 5; k++) {
                const y = 0.016 * S + (k / 5) * (L.bodyH * 0.24);
                const r = evalOuterR(y) + 0.008 * S;
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.011 * S, 0.009 * S, 0.006 * S], 8, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`potion_base_claw_${i + 1}`, clawGeo, matBrass));
            clawGeo.dispose();
        }

        const waistY = L.bodyH * 0.44;
        const rWaist = evalOuterR(waistY) + 0.007 * S;
        const waistGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rWaist - 0.003 * S, waistY - 0.011 * S],
            [rWaist + 0.007 * S, waistY - 0.008 * S],
            [rWaist + 0.007 * S, waistY + 0.008 * S],
            [rWaist - 0.003 * S, waistY + 0.011 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('potion_waist_band', waistGeo, matBrass)));
        waistGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const rv = makeMesh(`potion_waist_rivet_${i + 1}`, rivetGeo, matBrass);
            rv.position.set(Math.cos(ang) * (rWaist + 0.007 * S), waistY, Math.sin(ang) * (rWaist + 0.007 * S));
            animGroup.add(rv);
        }
        rivetGeo.dispose();

        const tagW = 0.068 * S;
        const tagH = 0.088 * S;
        const tagD = 0.010 * S;
        const tagCenterY = L.bodyH * 0.62;
        let maxRInTagSpan = 0;
        for (let k = 0; k <= 6; k++) {
            const sampleY = (tagCenterY - tagH * 0.55) + (k / 6) * (tagH * 1.15);
            maxRInTagSpan = Math.max(maxRInTagSpan, evalOuterR(sampleY));
        }
        const tagZ = maxRInTagSpan + tagD * 0.5 + 0.011 * S;

        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 2, 2.3);
        const tagMesh = markNamedPart(makeMesh('potion_hanging_tag', tagGeo, matParchment));
        tagMesh.position.set(0, tagCenterY, tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('potion_tag_emblem', tagMesh, matTagDecal, [tagW * 0.84, tagH * 0.84], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const eyeletGeo = new THREE.TorusGeometry(0.0075 * S, 0.0025 * S, 6, 12);
        const eyelet = makeMesh('potion_tag_eyelet', eyeletGeo, matBrass);
        eyelet.position.set(0, tagCenterY + tagH * 0.48, tagZ);
        animGroup.add(eyelet);
        eyeletGeo.dispose();

        const cordStartY = L.bodyH + 0.030 * S;
        const cordEndY = tagCenterY + tagH * 0.48;
        const tagCordPts = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const y = cordStartY + (cordEndY - cordStartY) * t;
            const zLin = L.rNeck * 1.24 + (tagZ - L.rNeck * 1.24) * t;
            const zSafe = Math.max(zLin, evalOuterR(y) + 0.008 * S);
            tagCordPts.push([0, y, zSafe]);
        }
        const tagCordGeo = makeTaperedTube(tagCordPts, 0.0038 * S, 8, 6, { profile: 'round' });
        animGroup.add(makeMesh('potion_tag_cord', tagCordGeo, matLeather));
        tagCordGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_potion_bottle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}