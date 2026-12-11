// Asset: magic_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (alchemical_vessel) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'magic_bottle',
    name: 'Arcane Magic Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'magic_item'],
    sceneTags: ['magic', 'bottle', 'potion', 'elixir', 'alchemy', 'mage', 'fantasy', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.45, max: 0.88, step: 0.05 },
        hasArcaneCage: { type: 'boolean', group: 'structure', default: true },
        hasOrbitingRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Elixir', values: { rarity: 'epic', accentColor: '', fillRatio: 0.74, hasArcaneCage: true, hasOrbitingRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Mana Vial', values: { rarity: 'rare', accentColor: '', fillRatio: 0.48, hasArcaneCage: false, hasOrbitingRing: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Philosopher Flask', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, hasArcaneCage: true, hasOrbitingRing: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Starlight Brew', values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.78, hasArcaneCage: true, hasOrbitingRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Caged Crimson Draught', values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.64, hasArcaneCage: true, hasOrbitingRing: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'arcane_spell_tome', 'alchemist_workbench', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.88, 0.74);
    const hasArcaneCage = options.hasArcaneCage !== undefined ? Boolean(options.hasArcaneCage) : true;
    const hasOrbitingRing = options.hasOrbitingRing !== undefined ? Boolean(options.hasOrbitingRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasArcaneCage, hasOrbitingRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { liquid: '#2F81F7', foam: '#7CE0FF', metal: '#9AA8B8', cork: '#9C6B3F', leather: '#5A3A22', wax: '#2F6FD6', gem: '#00E5FF' },
        epic: { liquid: '#8E44EC', foam: '#D6A4FF', metal: '#D4A24C', cork: '#8B5A32', leather: '#5A3A22', wax: '#C93B4B', gem: '#FF5CA8' },
        legendary: { liquid: '#E83865', foam: '#FFB26B', metal: '#E6B84C', cork: '#7A4A28', leather: '#4C2E1B', wax: '#9E1F3A', gem: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const foamHex = resolveHex(accentColor, pal.foam);
    const gemHex = resolveHex(accentColor, pal.gem);

    const bodyH = 0.285 * S;
    const neckH = 0.108 * S;
    const rBelly = 0.148 * S;
    const rNeck = 0.045 * S;
    const liqBotY = 0.016 * S;
    const liqTopY = liqBotY + (bodyH - 0.038 * S) * fillRatio;

    const L = strictLayout({
        S,
        rBelly,
        bodyH,
        neckH,
        rNeck,
        glassWall: 0.012 * S,
        liqBotY,
        liqTopY,
        corkBaseY: bodyH + neckH * 0.42,
        corkTopY: bodyH + neckH + 0.066 * S,
        rRingIn: rBelly + 0.042 * S,
        rRingOut: rBelly + 0.056 * S,
        ringCenterY: bodyH * 0.56,
        tagCenterY: bodyH * 0.46,
        tagPosZ: rBelly + 0.014 * S,
        hasArcaneCage,
        hasOrbitingRing,
        fillRatio
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        const swell = Math.sin(Math.pow(u, 0.86) * Math.PI);
        const baseFoot = L.rBelly * 0.62 * Math.pow(1 - u, 2.2);
        const shoulder = L.rNeck * Math.pow(u, 1.8);
        return Math.max(L.rNeck, baseFoot + shoulder + (L.rBelly - L.rNeck * 0.55) * swell * 0.86);
    };

    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
        color: '#D6F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false, renderOrder: 4
    });
    const matLiquid = makeMat('mat_bottle_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.06,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.42,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matMeniscus = makeMat('mat_bottle_meniscus', 'emissive_core', {
        color: foamHex, roughness: 0.10, metalness: 0.08,
        emissive: foamHex, emissiveIntensity: nightMode ? 1.65 : 0.62,
        dayEmissive: foamHex, dayEmissiveIntensity: 0.62,
        nightEmissive: foamHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCork = makeMat('mat_bottle_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_bottle_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRing = makeMat('mat_bottle_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matLeather = makeMat('mat_bottle_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matParchment = makeMat('mat_bottle_parchment', 'secondary_trim', {
        color: '#F2E5C9', roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });
    const matWax = makeMat('mat_bottle_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.38, metalness: 0.04
    });
    const matGem = makeMat('mat_bottle_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.55,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_bottle_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#8E44EC';
        ctx.beginPath();
        const cx = w * 0.5, cy = h * 0.40, rOut = w * 0.20, rIn = w * 0.08;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 - Math.PI * 0.5;
            const r = i % 2 === 0 ? rOut : rIn;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#4A2C16';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ELIXIR', w * 0.5, h * 0.74, w - 48);
    }, { width: 256, height: 256, roughness: 0.80, metalness: 0.02 });

    const matWaxDecal = makeCanvasDecal('mat_bottle_wax_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFD782';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFE4A8';
        ctx.beginPath();
        const cx = w * 0.5, cy = h * 0.5, rOut = w * 0.24, rIn = w * 0.10;
        for (let i = 0; i < 12; i++) {
            const ang = (i * Math.PI) / 6;
            const r = i % 2 === 0 ? rOut : rIn;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const lHex = rHex(applied.accentColor, p.liquid);
        const fHex = rHex(applied.accentColor, p.foam);
        const gHex = rHex(applied.accentColor, p.gem);
        if (matByName.mat_bottle_brass) matByName.mat_bottle_brass.color.set(p.metal);
        if (matByName.mat_bottle_ring) matByName.mat_bottle_ring.color.set(p.metal);
        if (matByName.mat_bottle_cork) matByName.mat_bottle_cork.color.set(p.cork);
        if (matByName.mat_bottle_wax) matByName.mat_bottle_wax.color.set(p.wax);
        if (matByName.mat_bottle_liquid) {
            matByName.mat_bottle_liquid.color.set(lHex);
            setDayEmissive(matByName.mat_bottle_liquid, lHex, 0.42);
            setNightEmissive(matByName.mat_bottle_liquid, lHex, 1.45);
        }
        if (matByName.mat_bottle_meniscus) {
            matByName.mat_bottle_meniscus.color.set(fHex);
            setDayEmissive(matByName.mat_bottle_meniscus, fHex, 0.62);
            setNightEmissive(matByName.mat_bottle_meniscus, fHex, 1.65);
        }
        if (matByName.mat_bottle_gem) {
            matByName.mat_bottle_gem.color.set(gHex);
            setDayEmissive(matByName.mat_bottle_gem, gHex, 0.55);
            setNightEmissive(matByName.mat_bottle_gem, gHex, 1.55);
        }
    });

    // Primary Outer Glass Vessel (watertight lathe)
    const glassPts = [[0, 0]];
    for (let i = 0; i <= 12; i++) {
        const y = (i / 12) * L.bodyH;
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeck * 0.96, L.bodyH + L.neckH * 0.45],
        [L.rNeck * 1.02, L.bodyH + L.neckH * 0.82],
        [L.rNeck * 1.30, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH * 0.40],
        [0, L.bodyH + L.neckH * 0.40]
    );
    const glassGeo = makeLatheProfile(glassPts, 20);
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // Inner Opaque Glowing Liquid + Bright Meniscus Rim
    const liqPts = [[0, L.liqBotY]];
    for (let i = 0; i <= 8; i++) {
        const y = L.liqBotY + (i / 8) * (L.liqTopY - L.liqBotY);
        liqPts.push([Math.max(0.012 * S, evalOuterR(y) - L.glassWall), y]);
    }
    liqPts.push([0, L.liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = Math.max(0.014 * S, evalOuterR(L.liqTopY) - L.glassWall * 1.06);
    const meniscusGeo = makeLatheProfile([
        [0, L.liqTopY - 0.002 * S],
        [rMeniscus * 0.78, L.liqTopY - 0.002 * S],
        [rMeniscus, L.liqTopY + 0.006 * S],
        [rMeniscus * 0.88, L.liqTopY + 0.009 * S],
        [0, L.liqTopY + 0.003 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('flask_meniscus_ring', meniscusGeo, matMeniscus, false)));
    meniscusGeo.dispose();

    // Suspended Arcane Core Crystal (core_pivot)
    const coreY = L.liqBotY + (L.liqTopY - L.liqBotY) * 0.50;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    });
    const coreRaw = new THREE.OctahedronGeometry(0.032 * S, 0);
    coreRaw.scale(0.85, 1.38, 0.85);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(coreRaw));
    const coreMesh = markNamedPart(makeMesh('flask_core_crystal', coreGeo, matGem, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    // Rising Alchemy Bubbles inside liquid
    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [bi, bx, bu, bz, bs] of [
        [1, 0.038, 0.30, 0.024, 1.05],
        [2, -0.042, 0.50, -0.020, 0.85],
        [3, 0.018, 0.70, -0.036, 0.72],
        [4, -0.024, 0.24, 0.038, 0.92],
        [5, 0.034, 0.62, 0.028, 0.65]
    ]) {
        const bub = makeMesh(`flask_bubble_${bi}`, bubbleGeo, matMeniscus, false);
        const by = L.liqBotY + (L.liqTopY - L.liqBotY - 0.016 * S) * bu;
        bub.position.set(bx * S, Math.max(L.liqBotY + 0.014 * S, by), bz * S);
        bub.scale.setScalar(bs);
        bub.userData.allowFloat = true;
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // Cork Stopper + Brass Finial + Crown Gem
    const corkGeo = makeLatheProfile([
        [0, L.corkBaseY],
        [L.rNeck * 0.78, L.corkBaseY],
        [L.rNeck * 0.86, L.bodyH + L.neckH],
        [L.rNeck * 1.10, L.corkTopY - 0.008 * S],
        [L.rNeck * 0.96, L.corkTopY],
        [0, L.corkTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.corkTopY - 0.004 * S],
        [L.rNeck * 0.84, L.corkTopY - 0.004 * S],
        [L.rNeck * 0.70, L.corkTopY + 0.016 * S],
        [L.rNeck * 0.38, L.corkTopY + 0.022 * S],
        [0, L.corkTopY + 0.022 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('flask_stopper_finial', finialGeo, matBrass)));
    finialGeo.dispose();

    const capGemRaw = new THREE.OctahedronGeometry(0.018 * S, 0);
    capGemRaw.scale(0.95, 1.30, 0.95);
    const capGemGeo = bakeConvexEdgeHighlight(makeFaceted(capGemRaw));
    const capGemMesh = makeMesh('flask_stopper_gem', capGemGeo, matGem);
    capGemMesh.position.set(0, L.corkTopY + 0.032 * S, 0);
    animGroup.add(capGemMesh);
    capGemGeo.dispose();

    // Neck Hardware: Brass Collar, Flared Lip Rim, Spiral Leather Wrap & Chunky Rivets
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.98, L.bodyH + 0.006 * S],
        [L.rNeck * 1.28, L.bodyH + 0.012 * S],
        [L.rNeck * 1.28, L.bodyH + 0.040 * S],
        [L.rNeck * 0.98, L.bodyH + 0.046 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('flask_neck_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.92, L.bodyH + L.neckH - 0.014 * S],
        [L.rNeck * 1.36, L.bodyH + L.neckH - 0.006 * S],
        [L.rNeck * 1.36, L.bodyH + L.neckH + 0.009 * S],
        [L.rNeck * 0.88, L.bodyH + L.neckH + 0.009 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('flask_lip_rim', lipGeo, matBrass)));
    lipGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rNeck * 1.06, L.bodyH + 0.044 * S, L.bodyH + L.neckH - 0.018 * S, {
        turns: 2.5, samples: 28, thickness: 0.007 * S, width: 0.012 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('flask_neck_leather_wrap', wrapGeo, matLeather)));
    wrapGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const rv = makeMesh(`flask_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(Math.cos(a) * L.rNeck * 1.27, L.bodyH + 0.026 * S, Math.sin(a) * L.rNeck * 1.27);
        animGroup.add(rv);
    }

    // Optional Structure 1: Brass Filigree Cage, Base Claws, Wax Seal & Hanging Parchment Tag
    if (L.hasArcaneCage) {
        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBelly * 0.68, 0],
            [L.rBelly * 0.74, 0.024 * S],
            [L.rBelly * 0.62, 0.024 * S],
            [0, 0.009 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('flask_base_plinth', footGeo, matBrass)));
        footGeo.dispose();

        const rBand = evalOuterR(L.bodyH * 0.44) + 0.009 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBand - 0.005 * S, L.bodyH * 0.44 - 0.012 * S],
            [rBand + 0.006 * S, L.bodyH * 0.44 - 0.008 * S],
            [rBand + 0.006 * S, L.bodyH * 0.44 + 0.008 * S],
            [rBand - 0.005 * S, L.bodyH * 0.44 + 0.012 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('flask_belly_band', bandGeo, matBrass)));
        bandGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.020 * S + (k / 8) * (L.bodyH - 0.002 * S);
                const r = evalOuterR(y) + 0.008 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`flask_cage_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();

            const clawPts = [];
            for (let k = 0; k <= 4; k++) {
                const y = 0.018 * S + (k / 4) * (L.bodyH * 0.26);
                const r = evalOuterR(y) + 0.009 * S;
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.011 * S, 0.009 * S, 0.006 * S], 6, 6, { profile: 'round' });
            animGroup.add(makeMesh(`flask_base_claw_${i + 1}`, clawGeo, matBrass));
            clawGeo.dispose();

            const bandStud = makeMesh(`flask_band_rivet_${i + 1}`, rivetGeo, matBrass);
            bandStud.position.set(c * (rBand + 0.005 * S), L.bodyH * 0.44, s * (rBand + 0.005 * S));
            animGroup.add(bandStud);
        }

        // Back-3/4 Focal Accent: Crescent Clasp on -Z belly band
        const crescentPts = [];
        for (let i = 0; i <= 8; i++) {
            const a = -0.65 * Math.PI + (i / 8) * 1.30 * Math.PI;
            crescentPts.push([Math.sin(a) * 0.028 * S, L.bodyH * 0.44 + Math.cos(a) * 0.028 * S, -(rBand + 0.009 * S)]);
        }
        const crescentGeo = makeTaperedTube(crescentPts, [0.003 * S, 0.008 * S, 0.003 * S], 10, 6, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('flask_back_crescent', crescentGeo, matBrass)));
        crescentGeo.dispose();

        // Hanging Parchment Tag at +Z (0 deg, staggered between 45 deg ribs, outside max evalOuterR)
        const cordPts = [
            [0, L.bodyH + 0.026 * S, L.rNeck * 1.24],
            [0, L.bodyH * 0.90, evalOuterR(L.bodyH * 0.90) + 0.011 * S],
            [0, L.bodyH * 0.72, evalOuterR(L.bodyH * 0.72) + 0.012 * S],
            [0, L.tagCenterY + 0.032 * S, L.tagPosZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.004 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('flask_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.010 * S, 0.0035 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('flask_parchment_tag', tagGeo, matParchment));
        tagMesh.position.set(0, L.tagCenterY, L.tagPosZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();
        mountSurfaceDecal('decal_bottle_tag', tagMesh, matTagDecal, [0.048 * S, 0.062 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Embossed Wax Seal at Front Neck Collar Knot
        const waxGeo = makeLatheProfile([
            [0, 0], [0.019 * S, 0], [0.021 * S, 0.005 * S], [0.017 * S, 0.009 * S], [0, 0.009 * S]
        ], 14);
        waxGeo.rotateX(Math.PI * 0.5);
        const waxMesh = markNamedPart(makeMesh('flask_wax_seal', waxGeo, matWax));
        waxMesh.position.set(0, L.bodyH + 0.026 * S, L.rNeck * 1.25);
        animGroup.add(waxMesh);
        waxGeo.dispose();
        mountSurfaceDecal('decal_bottle_wax', waxMesh, matWaxDecal, [0.032 * S, 0.032 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
    }
    rivetGeo.dispose();

    // Optional Structure 2: Orbiting Arcane Rune Ring (ring_1_pivot, zeroed rest pose)
    if (L.hasOrbitingRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.65 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.22, 0, -0.14] });
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRingIn, -0.006 * S],
            [L.rRingOut, -0.004 * S],
            [L.rRingOut, 0.004 * S],
            [L.rRingIn, 0.006 * S],
            [L.rRingIn, -0.006 * S]
        ], 24));
        const ringMesh = markNamedPart(makeMesh('flask_orbit_ring', ringGeo, matRing, false));
        ringMesh.userData.allowFloat = true;
        ring1Offset.add(ringMesh);
        ringGeo.dispose();

        const moteRaw = new THREE.OctahedronGeometry(0.012 * S, 0);
        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(moteRaw));
        const rMote = (L.rRingIn + L.rRingOut) * 0.5;
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const mote = makeMesh(`flask_ring_gem_${i + 1}`, moteGeo, matGem, false);
            mote.position.set(Math.cos(a) * rMote, 0, Math.sin(a) * rMote);
            mote.userData.allowFloat = true;
            ring1Offset.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_magic_bottle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}