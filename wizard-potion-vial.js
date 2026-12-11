// Asset: wizard_potion_vial | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (alchemical_vessel) | Rig: handheld_showcase | Style: vinyl_chibi
// Multi-layer wizard potion vial with opaque luminous elixir, spinning arcane core, cork finial, brass cage & parchment tag.

export const meta = {
    id: 'wizard_potion_vial',
    name: 'Wizard Potion Vial',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['wizard', 'potion', 'vial', 'alchemy', 'magic', 'elixir', 'mage', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.42, max: 0.88, step: 0.06 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        hasArcaneCageAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Mana Vial',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.74, bodyHeight: 0.30, hasArcaneCageAndTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Draught',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.44, bodyHeight: 0.24, hasArcaneCageAndTag: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Archmage Grand Elixir',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, bodyHeight: 0.38, hasArcaneCageAndTag: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Starlight Night Brew',
            values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.78, bodyHeight: 0.32, hasArcaneCageAndTag: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crimson Phoenix Vial',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.62, bodyHeight: 0.34, hasArcaneCageAndTag: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['wizard_spellbook_tome', 'arcane_alchemy_stand', 'crystal_mana_shard', 'enchanted_wizard_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, sat, smooth01, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.42, 0.88, 0.74);
    const bodyHeight = clamp(options.bodyHeight, 0.24, 0.38, 0.30);
    const hasArcaneCageAndTag = options.hasArcaneCageAndTag !== undefined ? Boolean(options.hasArcaneCageAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, bodyHeight, hasArcaneCageAndTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { liquid: '#2F81F7', meniscus: '#7CC6FF', cage: '#B8C4D0', wax: '#2F6FD6', cork: '#9C6B3F' },
        epic: { liquid: '#8E44EC', meniscus: '#D2A8FF', cage: '#D4A24C', wax: '#C93B4B', cork: '#8B5A32' },
        legendary: { liquid: '#FF3B6B', meniscus: '#FF9EC4', cage: '#E6B84C', wax: '#9E1F3B', cork: '#7A4A28' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const menHex = resolveHex(accentColor, pal.meniscus);

    const L = strictLayout({
        S,
        bodyH: bodyHeight * S,
        neckH: 0.112 * S,
        rBelly: 0.146 * S,
        rBase: 0.088 * S,
        rNeck: 0.044 * S,
        corkH: 0.072 * S,
        fillRatio,
        hasArcaneCageAndTag: hasArcaneCageAndTag ? 1 : 0
    });

    const evalOuterR = (y) => {
        const u = sat(y / L.bodyH);
        const baseToNeck = L.rBase + (L.rNeck - L.rBase) * smooth01(u);
        const bulge = (L.rBelly - L.rBase * 0.55 - L.rNeck * 0.45) * Math.sin(Math.pow(u, 0.76) * Math.PI);
        return baseToNeck + bulge;
    };

    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: '#D8F3FF',
        roughness: 0.08,
        metalness: 0.14,
        clearcoat: 0.85,
        clearcoatRoughness: 0.08,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matLiquid = makeMat('mat_vial_liquid', 'emissive_core', {
        color: liqHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: liqHex,
        emissiveIntensity: nightMode ? 1.25 : 0.32,
        dayEmissive: liqHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: liqHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    const matCore = makeMat('mat_vial_core', 'emissive_core', {
        color: menHex,
        roughness: 0.10,
        metalness: 0.10,
        emissive: menHex,
        emissiveIntensity: nightMode ? 1.75 : 0.55,
        dayEmissive: menHex,
        dayEmissiveIntensity: 0.55,
        nightEmissive: menHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });
    const matBrass = makeMat('mat_vial_brass', 'metal_hardware', {
        color: pal.cage,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCork = makeMat('mat_vial_cork', 'wood_natural', {
        color: pal.cork,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cork'
    });
    const matCord = makeMat('mat_vial_cord', 'cloth_accent', {
        color: '#5A3A22',
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matParchment = makeMat('mat_vial_parchment', 'secondary_trim', {
        color: '#FFF2D6',
        roughness: 0.88,
        metalness: 0.0,
        aoMode: 'warm'
    });
    const matWax = makeMat('mat_vial_wax', 'primary_surface', {
        color: pal.wax,
        roughness: 0.42,
        metalness: 0.04,
        aoMode: 'warm'
    });

    const matTagDecal = makeCanvasDecal('mat_vial_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = Math.max(4, w * 0.028);
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.save();
        ctx.translate(w * 0.5, h * 0.42);
        ctx.fillStyle = liqHex;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const r = i % 2 === 0 ? w * 0.24 : w * 0.095;
            if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#4A2E14';
        ctx.lineWidth = Math.max(2, w * 0.015);
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = '#4A2E14';
        ctx.font = `bold ${Math.round(h * 0.13)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MANA', w * 0.5, h * 0.78, w * 0.72);
    }, {
        size: 256,
        roughness: 0.76,
        metalness: 0.02,
        transparent: true,
        alphaTest: 0.25,
        nightEmissive: liqHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.liquid);
        const m = rHex(applied.accentColor, p.meniscus);
        if (matByName.mat_vial_brass) matByName.mat_vial_brass.color.set(p.cage);
        if (matByName.mat_vial_wax) matByName.mat_vial_wax.color.set(p.wax);
        if (matByName.mat_vial_cork) matByName.mat_vial_cork.color.set(p.cork);
        if (matByName.mat_vial_liquid) {
            matByName.mat_vial_liquid.color.set(g);
            setDayEmissive(matByName.mat_vial_liquid, g, 0.32);
            setNightEmissive(matByName.mat_vial_liquid, g, 1.25);
        }
        if (matByName.mat_vial_core) {
            matByName.mat_vial_core.color.set(m);
            setDayEmissive(matByName.mat_vial_core, m, 0.55);
            setNightEmissive(matByName.mat_vial_core, m, 1.75);
        }
        if (matByName.mat_vial_tag_decal) {
            setNightEmissive(matByName.mat_vial_tag_decal, g, 0.65);
        }
    });

    // 1. Outer Glass Vessel (watertight lathe profile)
    const glassPts = [[0, 0], [L.rBase * 0.92, 0], [L.rBase, 0.008 * S]];
    for (let i = 1; i <= 9; i++) {
        const y = 0.008 * S + (i / 9) * (L.bodyH - 0.008 * S);
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeck * 0.98, L.bodyH + L.neckH * 0.45],
        [L.rNeck * 1.06, L.bodyH + L.neckH * 0.78],
        [L.rNeck * 1.34, L.bodyH + L.neckH * 0.94],
        [L.rNeck * 1.30, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH]
    );
    const glassGeo = makeLatheProfile(glassPts, lodSeg(20, 12));
    animGroup.add(markNamedPart(makeMesh('vial_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 2. Opaque Glossy/Emissive Inner Elixir Liquid (zero double-transparent sort risk)
    const liqBotY = 0.015 * S;
    const liqTopY = liqBotY + (L.bodyH - 0.032 * S) * fillRatio;
    const liqPts = [[0, liqBotY], [evalOuterR(liqBotY) * 0.82, liqBotY]];
    for (let i = 1; i <= 7; i++) {
        const y = liqBotY + (i / 7) * (liqTopY - liqBotY);
        liqPts.push([evalOuterR(y) * 0.86, y]);
    }
    liqPts.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, lodSeg(18, 10));
    animGroup.add(markNamedPart(makeMesh('vial_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    // Luminous Meniscus Rim sitting cleanly above liquid top
    const rMen = evalOuterR(liqTopY) * 0.84;
    const menGeo = makeLatheProfile([
        [rMen * 0.70, liqTopY + 0.002 * S],
        [rMen, liqTopY + 0.005 * S],
        [rMen * 0.98, liqTopY + 0.011 * S],
        [rMen * 0.68, liqTopY + 0.006 * S],
        [rMen * 0.70, liqTopY + 0.002 * S]
    ], lodSeg(16, 10));
    animGroup.add(markNamedPart(makeMesh('vial_meniscus_ring', menGeo, matCore, false)));
    menGeo.dispose();

    // 3. Spinning Arcane Core Pivot (faceted star crystal + rising bubbles)
    const coreY = Math.min(liqBotY + (liqTopY - liqBotY) * 0.52, L.bodyH * 0.46);
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
    });
    const rawCoreGeo = new THREE.OctahedronGeometry(0.030 * S, 0);
    rawCoreGeo.scale(0.85, 1.35, 0.85);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoreGeo));
    corePivot.add(markNamedPart(makeMesh('vial_core_crystal', coreGeo, matCore, false)));
    coreGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const bubbleSpecs = [
        [1, 0.036, 0.022, 0.024, 1.0],
        [2, -0.034, 0.038, -0.020, 0.85],
        [3, 0.016, -0.028, -0.036, 0.75],
        [4, -0.024, -0.016, 0.034, 0.90],
        [5, 0.008, 0.044, -0.014, 0.65]
    ];
    for (const [bi, bx, by, bz, bs] of bubbleSpecs) {
        const clampedBy = clamp(coreY + by * S, liqBotY + 0.018 * S, liqTopY - 0.018 * S, coreY) - coreY;
        const bub = makeMesh(`vial_elixir_bubble_${bi}`, bubbleGeo, matCore, false);
        bub.position.set(bx * S, clampedBy, bz * S);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    // 4. Cork Stopper, Finial Cap & Arcane Star Crest
    const corkBaseY = L.bodyH + L.neckH * 0.42;
    const corkTopY = L.bodyH + L.neckH + L.corkH;
    const corkGeo = makeLatheProfile([
        [0, corkBaseY],
        [L.rNeck * 0.78, corkBaseY],
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 1.12, corkTopY - 0.008 * S],
        [L.rNeck * 1.02, corkTopY],
        [0, corkTopY + 0.005 * S]
    ], lodSeg(14, 10));
    animGroup.add(markNamedPart(makeMesh('vial_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.002 * S],
        [L.rNeck * 0.86, corkTopY - 0.002 * S],
        [L.rNeck * 0.92, corkTopY + 0.012 * S],
        [L.rNeck * 0.56, corkTopY + 0.024 * S],
        [0, corkTopY + 0.026 * S]
    ], lodSeg(12, 8)));
    animGroup.add(markNamedPart(makeMesh('vial_cork_finial_cap', finialGeo, matBrass)));
    finialGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const r = i % 2 === 0 ? 0.028 * S : 0.011 * S;
        starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.010 * S, 0.003 * S, { bevelSegments: 2 }));
    const starMesh = markNamedPart(makeMesh('vial_cork_star_crest', starGeo, matBrass));
    starMesh.position.set(0, corkTopY + 0.044 * S, 0);
    animGroup.add(starMesh);
    starGeo.dispose();

    // 5. Neck Collar, Flared Lip Rim, Studs, Cord & Foot Ring
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.98, L.bodyH + 0.008 * S],
        [L.rNeck * 1.28, L.bodyH + 0.014 * S],
        [L.rNeck * 1.28, L.bodyH + 0.044 * S],
        [L.rNeck * 0.98, L.bodyH + 0.050 * S]
    ], lodSeg(16, 10)));
    animGroup.add(markNamedPart(makeMesh('vial_neck_collar', neckCollarGeo, matBrass)));
    neckCollarGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.92, L.bodyH + L.neckH - 0.014 * S],
        [L.rNeck * 1.38, L.bodyH + L.neckH - 0.006 * S],
        [L.rNeck * 1.38, L.bodyH + L.neckH + 0.008 * S],
        [L.rNeck * 0.92, L.bodyH + L.neckH + 0.008 * S]
    ], lodSeg(16, 10)));
    animGroup.add(markNamedPart(makeMesh('vial_lip_rim', lipRimGeo, matBrass)));
    lipRimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`vial_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rNeck * 1.26, L.bodyH + 0.029 * S, Math.sin(a) * L.rNeck * 1.26);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const cordGeo = wrapRibbonOnSurface(L.rNeck * 1.12, L.bodyH + 0.052 * S, L.bodyH + 0.084 * S, {
        turns: 2.2,
        samples: 24,
        thickness: 0.007 * S,
        width: 0.009 * S,
        embed: 0,
        profile: 'round'
    });
    animGroup.add(markNamedPart(makeMesh('vial_neck_cord', cordGeo, matCord)));
    cordGeo.dispose();

    const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase * 1.06, 0],
        [L.rBase * 1.10, 0.020 * S],
        [L.rBase * 0.94, 0.022 * S],
        [0, 0.010 * S]
    ], lodSeg(18, 12)));
    animGroup.add(markNamedPart(makeMesh('vial_foot_ring', footRingGeo, matBrass)));
    footRingGeo.dispose();

    // 6. Optional Structure: Brass Filigree Cage, Spiral Wire Wrap, Hanging Parchment Tag & Wax Seal
    if (hasArcaneCageAndTag) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);

            // Curved cage rib strictly outside evalOuterR(y) + 0.007 * S
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.016 * S + (k / 8) * (L.bodyH + 0.008 * S);
                const r = evalOuterR(y) + 0.008 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.009 * S, 0.006 * S, 0.007 * S], 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`vial_cage_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();

            // Sculpted base claw hugging outside the lower glass curve
            const clawPts = [];
            for (let k = 0; k <= 4; k++) {
                const y = 0.014 * S + (k / 4) * (L.bodyH * 0.28);
                const r = evalOuterR(y) + 0.011 * S;
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.013 * S, 0.008 * S, 0.005 * S], 8, 6, { profile: 'd_trim' });
            animGroup.add(makeMesh(`vial_base_claw_${i + 1}`, clawGeo, matBrass));
            clawGeo.dispose();
        }

        // Spiral brass wire wrap around belly (strictly outside glass)
        const wireGeo = wrapRibbonOnSurface((y) => evalOuterR(y) + 0.007 * S, L.bodyH * 0.24, L.bodyH * 0.86, {
            turns: 1.5,
            samples: 32,
            thickness: 0.0045 * S,
            width: 0.006 * S,
            embed: 0,
            startDeg: 35,
            profile: 'round'
        });
        animGroup.add(markNamedPart(makeMesh('vial_spiral_wire', wireGeo, matBrass)));
        wireGeo.dispose();

        // Hanging parchment tag at 0° (+Z), offset past maxOuterR across full tag span
        const yTagBot = L.bodyH * 0.34;
        const yTagTop = L.bodyH * 0.70;
        let maxTagSpanR = 0;
        for (let k = 0; k <= 8; k++) {
            const ySample = yTagBot + (k / 8) * (yTagTop - yTagBot);
            maxTagSpanR = Math.max(maxTagSpanR, evalOuterR(ySample));
        }
        const tagW = 0.068 * S;
        const tagH = 0.092 * S;
        const tagD = 0.009 * S;
        const tagCenterY = (yTagBot + yTagTop) * 0.5;
        const tagCenterZ = maxTagSpanR + 0.015 * S;

        const tagHost = makeGroup('vial_tag_host');
        tagHost.position.set(0, tagCenterY, tagCenterZ);
        tagHost.rotation.set(-0.04, 0, 0.05);
        animGroup.add(tagHost);

        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('vial_parchment_tag', tagGeo, matParchment));
        tagHost.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('vial_tag_glyph_decal', tagMesh, matTagDecal, [tagW * 0.84, tagH * 0.84], {
            face: '+z',
            surfaceOffset: 0.0045,
            parent: tagHost
        });

        // Curved tether cord connecting neck wrap to tag top without touching glass
        const tetherPts = [
            [0, L.bodyH + 0.064 * S, L.rNeck * 1.18],
            [0, L.bodyH + 0.016 * S, L.rNeck * 1.55],
            [0, L.bodyH * 0.86, evalOuterR(L.bodyH * 0.86) + 0.016 * S],
            [0, tagCenterY + tagH * 0.42, tagCenterZ]
        ];
        const tetherGeo = makeTaperedTube(tetherPts, 0.004 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('vial_tag_tether', tetherGeo, matCord));
        tetherGeo.dispose();

        // Wax seal medallion on neck cord knot (+Z)
        const waxGeo = makeLatheProfile([
            [0, 0],
            [0.019 * S, 0],
            [0.021 * S, 0.006 * S],
            [0.016 * S, 0.011 * S],
            [0, 0.010 * S]
        ], 12);
        waxGeo.rotateX(Math.PI * 0.5);
        const waxMesh = markNamedPart(makeMesh('vial_wax_seal', waxGeo, matWax));
        waxMesh.position.set(0, L.bodyH + 0.062 * S, L.rNeck * 1.16);
        animGroup.add(waxMesh);
        waxGeo.dispose();

        // Back-3/4 decorative brass alchemical medallion at 180° (-Z)
        const backMedY = L.bodyH * 0.50;
        const backMedZ = -(evalOuterR(backMedY) + 0.012 * S);
        const backMedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.024 * S, 0],
            [0.026 * S, 0.007 * S],
            [0.018 * S, 0.012 * S],
            [0, 0.012 * S]
        ], 10));
        backMedGeo.rotateX(-Math.PI * 0.5);
        const backMedMesh = makeMesh('vial_back_medallion', backMedGeo, matBrass);
        backMedMesh.position.set(0, backMedY, backMedZ);
        animGroup.add(backMedMesh);
        backMedGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_vial_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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