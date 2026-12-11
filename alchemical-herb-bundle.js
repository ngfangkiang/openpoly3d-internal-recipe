// Asset: alchemical_herb_bundle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'alchemical_herb_bundle',
    name: 'Alchemical Herb Bundle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_ingredient', 'consumable_herb'],
    sceneTags: ['alchemy', 'herb', 'botanical', 'bundle', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sprigCount: { type: 'number', group: 'proportion', default: 10, min: 6, max: 14, step: 2 },
        bundleHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.02 },
        hasApothecaryTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moonleaf Apothecary Sheaf',
            values: { rarity: 'epic', accentColor: '', sprigCount: 10, bundleHeight: 0.42, hasApothecaryTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forager Field Sprig',
            values: { rarity: 'rare', accentColor: '', sprigCount: 6, bundleHeight: 0.34, hasApothecaryTag: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Alchemist Harvest',
            values: { rarity: 'legendary', accentColor: '', sprigCount: 14, bundleHeight: 0.52, hasApothecaryTag: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Bloom',
            values: { rarity: 'epic', accentColor: '#00E5FF', sprigCount: 12, bundleHeight: 0.44, hasApothecaryTag: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Sage Bundle',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', sprigCount: 8, bundleHeight: 0.48, hasApothecaryTag: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'apothecary_mortar_pestle', 'alchemist_reagent_satchel', 'glowing_mana_mushroom'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeCurvedPatch, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
        mountPivotAtLocal, makeBonePivot, makeSkinnedTube, registerJoint,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sprigCount = clampInt(options.sprigCount, 6, 14, 10);
    const bundleHeight = clamp(options.bundleHeight, 0.32, 0.54, 0.42);
    const hasApothecaryTag = options.hasApothecaryTag !== undefined ? Boolean(options.hasApothecaryTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, sprigCount, bundleHeight, hasApothecaryTag, nightMode, scale: S });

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
            leafMain: '#3B8C5A',
            leafAccent: '#69B588',
            blossom: '#4FC3F7',
            leather: '#5E3D26',
            brass: '#B8C4D0',
            wax: '#2F6FD6',
            stem: '#735638'
        },
        epic: {
            leafMain: '#2F7D66',
            leafAccent: '#5CB5A0',
            blossom: '#B37BFF',
            leather: '#5A3A22',
            brass: '#D4A24C',
            wax: '#B82B3D',
            stem: '#6E5033'
        },
        legendary: {
            leafMain: '#477D3A',
            leafAccent: '#86B856',
            blossom: '#FF9E2C',
            leather: '#4E2E1B',
            brass: '#E6B84C',
            wax: '#C93B4B',
            stem: '#644428'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.blossom);

    const L = strictLayout({
        S,
        sprigCount,
        hasApothecaryTag,
        bundleH: bundleHeight * S,
        waistY: bundleHeight * 0.36 * S,
        rFoot: 0.082 * S,
        rWaist: 0.042 * S,
        rCrown: 0.112 * S,
        coreTopY: bundleHeight * 0.68 * S,
        blossomY: bundleHeight * 0.78 * S,
        rVial: 0.020 * S,
        vialH: 0.072 * S,
        tagW: 0.068 * S,
        tagH: 0.092 * S,
        tagD: 0.008 * S
    });

    const matStem = makeMat('mat_herb_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.86, metalness: 0.0, microKind: 'bark',
        weathering: roleProfile.weatheringPreset
    });
    const matLeafMain = makeMat('mat_herb_leaf_main', 'organic_skin', {
        color: pal.leafMain, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matLeafAccent = makeMat('mat_herb_leaf_accent', 'organic_skin', {
        color: pal.leafAccent, roughness: 0.46, metalness: 0.03, aoMode: 'warm'
    });
    const matTwine = makeMat('mat_herb_twine', 'cloth_accent', {
        color: '#C8A978', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matLeather = makeMat('mat_herb_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_herb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWax = makeMat('mat_herb_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.22, metalness: 0.06
    });
    const matParchment = makeMat('mat_herb_parchment', 'cloth_accent', {
        color: '#EFE2C6', roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });
    const matBlossom = makeMat('mat_herb_blossom', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matVialGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matCork = makeMat('mat_vial_cork', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.84, metalness: 0.0, microKind: 'cork'
    });

    const matTagDecal = makeCanvasDecal('mat_apothecary_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#9C6B3F';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.strokeStyle = '#3B6E4C';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.72, h * 0.58);
        ctx.lineTo(w * 0.28, h * 0.58);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = '#3B6E4C';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.44, w * 0.08, h * 0.11, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#4A2F1B';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HERBA', w * 0.5, h * 0.74, w * 0.76);
        ctx.font = 'bold 20px serif';
        ctx.fillText('NO. VII', w * 0.5, h * 0.86, w * 0.72);
    }, {
        width: 256,
        height: 256,
        roughness: 0.82,
        metalness: 0.0,
        alphaTest: 0.25,
        transparent: true,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.28,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.blossom);
        if (matByName.mat_herb_leaf_main) matByName.mat_herb_leaf_main.color.set(p.leafMain);
        if (matByName.mat_herb_leaf_accent) matByName.mat_herb_leaf_accent.color.set(p.leafAccent);
        if (matByName.mat_herb_leather) matByName.mat_herb_leather.color.set(p.leather);
        if (matByName.mat_herb_brass) matByName.mat_herb_brass.color.set(p.brass);
        if (matByName.mat_herb_wax) matByName.mat_herb_wax.color.set(p.wax);
        if (matByName.mat_herb_stem) matByName.mat_herb_stem.color.set(p.stem);
        if (matByName.mat_herb_blossom) {
            matByName.mat_herb_blossom.color.set(g);
            setDayEmissive(matByName.mat_herb_blossom, g, 0.32);
            setNightEmissive(matByName.mat_herb_blossom, g, 1.35);
        }
        if (matByName.mat_apothecary_tag_decal) {
            setNightEmissive(matByName.mat_apothecary_tag_decal, g, 0.28);
        }
    });

    const evalSheafR = (y) => {
        if (y <= L.waistY) {
            const u = Math.max(0, Math.min(1, y / L.waistY));
            return L.rFoot + (L.rWaist - L.rFoot) * Math.sin(u * Math.PI * 0.5);
        }
        const u = Math.max(0, Math.min(1, (y - L.waistY) / Math.max(0.01, L.coreTopY - L.waistY)));
        return L.rWaist + (L.rCrown * 0.68 - L.rWaist) * (1 - Math.cos(u * Math.PI * 0.5));
    };

    const coreGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.84, 0],
        [L.rFoot * 0.86, 0.020 * S],
        [L.rWaist * 1.02, L.waistY * 0.68],
        [L.rWaist * 0.94, L.waistY],
        [L.rWaist * 1.12, L.waistY + 0.045 * S],
        [L.rCrown * 0.64, L.coreTopY],
        [L.rCrown * 0.42, L.coreTopY + 0.025 * S],
        [0, L.coreTopY + 0.032 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('herb_stem_core', coreGeo, matStem)));
    coreGeo.dispose();

    for (let i = 0; i < L.sprigCount; i++) {
        const ang = (i / L.sprigCount) * Math.PI * 2 + (rand() - 0.5) * 0.16;
        const twist = 0.22 + (rand() - 0.5) * 0.08;
        const topFrac = 0.72 + (i % 3) * 0.06 + (rand() - 0.5) * 0.04;
        const pts = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const y = 0.002 * S + t * (L.bundleH * topFrac);
            const a = ang + (t - 0.36) * twist;
            const r = evalSheafR(Math.min(y, L.coreTopY)) * (0.90 + 0.12 * t) + (t > 0.5 ? (t - 0.5) * 0.042 * S : 0);
            pts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
        }
        const stemGeo = makeTaperedTube(pts, [0.011 * S, 0.009 * S, 0.008 * S, 0.007 * S, 0.005 * S], 8, 6);
        animGroup.add(makeMesh(`herb_outer_stem_${i + 1}`, stemGeo, matStem));
        stemGeo.dispose();

        const leafAng = ang + 0.14;
        const leafW = (0.048 + (i % 2) * 0.010) * S;
        const leafH = (0.095 + (i % 3) * 0.014) * S;
        const leafGeo = makeCurvedPatch(leafW, leafH, 0.007 * S, 0.38, 0.52, { segX: 4, segY: 5, oval: 0.86 });
        const leafMat = (i % 2 === 0) ? matLeafMain : matLeafAccent;
        const leaf = makeMesh(`herb_leaf_lower_${i + 1}`, leafGeo, leafMat);
        const ly = L.waistY + (L.bundleH - L.waistY) * (0.34 + (i % 2) * 0.08);
        const lr = evalSheafR(Math.min(ly, L.coreTopY)) * 0.88;
        leaf.position.set(Math.cos(leafAng) * lr, ly, Math.sin(leafAng) * lr);
        leaf.rotation.set(0.58 + (rand() - 0.5) * 0.14, Math.atan2(Math.cos(leafAng), Math.sin(leafAng)), (rand() - 0.5) * 0.18);
        animGroup.add(leaf);
        leafGeo.dispose();
    }

    const upperLeafCount = Math.max(6, Math.round(L.sprigCount * 0.75));
    for (let i = 0; i < upperLeafCount; i++) {
        const ang = ((i + 0.5) / upperLeafCount) * Math.PI * 2 + (rand() - 0.5) * 0.14;
        const leafW = 0.042 * S;
        const leafH = 0.082 * S;
        const leafGeo = makeCurvedPatch(leafW, leafH, 0.006 * S, 0.32, 0.44, { segX: 4, segY: 5, oval: 0.88 });
        const leaf = makeMesh(`herb_leaf_upper_${i + 1}`, leafGeo, (i % 2 === 0) ? matLeafAccent : matLeafMain);
        const ly = L.bundleH * (0.68 + (i % 2) * 0.05);
        const lr = L.rCrown * (0.52 + (i % 2) * 0.08);
        leaf.position.set(Math.cos(ang) * lr, ly, Math.sin(ang) * lr);
        leaf.rotation.set(0.34 + (rand() - 0.5) * 0.12, Math.atan2(Math.cos(ang), Math.sin(ang)), (rand() - 0.5) * 0.15);
        animGroup.add(leaf);
        leafGeo.dispose();
    }

    const spireSpecs = [
        { ang: 0.45, lean: 0.085, hMul: 0.98 },
        { ang: 1.95, lean: 0.092, hMul: 0.92 },
        { ang: 3.55, lean: 0.078, hMul: 0.95 },
        { ang: 5.10, lean: 0.088, hMul: 0.89 }
    ];
    const budGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 1.35, seed: 41 });
    for (let i = 0; i < spireSpecs.length; i++) {
        const sp = spireSpecs[i];
        const c = Math.cos(sp.ang), s = Math.sin(sp.ang);
        const yBase = L.coreTopY - 0.04 * S;
        const yTop = L.bundleH * sp.hMul;
        const rBase = L.rCrown * 0.34;
        const rTip = L.rCrown * 0.62 + sp.lean * S * 0.45;
        const spPts = [
            [c * rBase, yBase, s * rBase],
            [c * (rBase + (rTip - rBase) * 0.42), yBase + (yTop - yBase) * 0.45, s * (rBase + (rTip - rBase) * 0.42)],
            [c * rTip, yTop, s * rTip]
        ];
        const spGeo = makeTaperedTube(spPts, [0.006 * S, 0.005 * S, 0.0035 * S], 8, 6);
        animGroup.add(makeMesh(`herb_flower_spire_${i + 1}`, spGeo, matStem));
        spGeo.dispose();

        for (let b = 0; b < 3; b++) {
            const bt = 0.62 + b * 0.18;
            const bx = c * (rBase + (rTip - rBase) * bt);
            const by = yBase + (yTop - yBase) * bt;
            const bz = s * (rBase + (rTip - rBase) * bt);
            const bud = makeMesh(`herb_spire_bud_${i + 1}_${b + 1}`, budGeo, matBlossom, false);
            bud.position.set(bx, by, bz);
            bud.scale.setScalar(1.0 - b * 0.15);
            animGroup.add(bud);
        }
    }
    budGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.blossomY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.005, bobHz: 0.85 }
    });
    markNamedPart(corePivot);

    const calyxGeo = makeLatheProfile([
        [0, -0.022 * S],
        [0.018 * S, -0.018 * S],
        [0.032 * S, 0.006 * S],
        [0.024 * S, 0.014 * S],
        [0, 0.006 * S]
    ], 10);
    corePivot.add(makeMesh('moon_blossom_calyx', calyxGeo, matLeafMain));
    calyxGeo.dispose();

    const petalGeo = makeCurvedPatch(0.030 * S, 0.056 * S, 0.005 * S, 0.35, 0.48, { segX: 4, segY: 5, oval: 0.85 });
    for (let p = 0; p < 5; p++) {
        const pa = (p / 5) * Math.PI * 2;
        const petal = makeMesh(`moon_blossom_petal_${p + 1}`, petalGeo, matBlossom, false);
        petal.position.set(Math.cos(pa) * 0.018 * S, 0.022 * S, Math.sin(pa) * 0.018 * S);
        petal.rotation.set(0.42, Math.atan2(Math.cos(pa), Math.sin(pa)), 0);
        corePivot.add(petal);
    }
    petalGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const gemMesh = makeMesh('moon_blossom_core_gem', gemGeo, matBlossom, false);
    gemMesh.position.set(0, 0.030 * S, 0);
    gemMesh.scale.set(0.92, 1.32, 0.92);
    corePivot.add(markNamedPart(gemMesh));
    gemGeo.dispose();

    const twineGeo = wrapRibbonOnSurface(
        (y) => evalSheafR(y) + 0.005 * S,
        L.waistY - 0.034 * S,
        L.waistY + 0.034 * S,
        { turns: 4, samples: 40, thickness: 0.009 * S, width: 0.013 * S, embed: 0.002 * S, profile: 'round' }
    );
    animGroup.add(markNamedPart(makeMesh('twine_waist_wrap', twineGeo, matTwine)));
    twineGeo.dispose();

    const knotGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleZ: 0.92, seed: 19 });
    const knotMesh = makeMesh('twine_back_knot', knotGeo, matTwine);
    const knotAng = -Math.PI * 0.72;
    const rKnot = L.rWaist + 0.014 * S;
    knotMesh.position.set(Math.cos(knotAng) * rKnot, L.waistY - 0.006 * S, Math.sin(knotAng) * rKnot);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [
        Math.cos(knotAng) * (rKnot + 0.004 * S),
        L.waistY - 0.012 * S,
        Math.sin(knotAng) * (rKnot + 0.004 * S)
    ], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-20, 20], z: [-20, 20] }
    });
    const outX = Math.cos(knotAng);
    const outZ = Math.sin(knotAng);
    const tasselRig = makeSkinnedTube('twine_tassel_tail', [
        [0, 0, 0],
        [outX * 0.032 * S, -0.042 * S, outZ * 0.032 * S],
        [outX * 0.056 * S, -0.088 * S, outZ * 0.056 * S],
        [outX * 0.068 * S, -0.125 * S, outZ * 0.068 * S]
    ], [0.007 * S, 0.0065 * S, 0.006 * S, 0.005 * S], matTwine, {
        boneCount: 3,
        bonePrefix: 'tassel',
        parent: tasselPivot,
        pinRoot: true,
        tubularSeg: 12,
        radialSeg: 6
    });
    for (const b of tasselRig.bones) {
        registerJoint(b, {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-18, 18], y: [-15, 15], z: [-18, 18] }
        });
    }
    const beadGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    const beadMesh = makeMesh('twine_tassel_bead', beadGeo, matBrass);
    beadMesh.position.set(...tasselRig.tipLocalPos);
    tasselRig.tipBone.add(beadMesh);
    beadGeo.dispose();

    if (L.hasApothecaryTag) {
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rWaist + 0.004 * S, L.waistY - 0.022 * S],
            [L.rWaist + 0.015 * S, L.waistY - 0.019 * S],
            [L.rWaist + 0.016 * S, L.waistY + 0.019 * S],
            [L.rWaist + 0.004 * S, L.waistY + 0.022 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('apothecary_leather_band', bandGeo, matLeather)));
        bandGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.036 * S, 0.012 * S, 0.004 * S, 2, 2.4));
        const buckle = makeMesh('apothecary_brass_buckle', buckleGeo, matBrass);
        buckle.position.set(0, L.waistY, L.rWaist + 0.017 * S);
        animGroup.add(buckle);
        buckleGeo.dispose();

        const studGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const sa = (i * 0.5 + 0.25) * Math.PI;
            const stud = makeMesh(`apothecary_band_stud_${i + 1}`, studGeo, matBrass);
            stud.position.set(Math.cos(sa) * (L.rWaist + 0.017 * S), L.waistY, Math.sin(sa) * (L.rWaist + 0.017 * S));
            animGroup.add(stud);
        }
        studGeo.dispose();

        const tagZ = L.rFoot + 0.016 * S;
        const tagY = L.waistY - 0.068 * S;
        const cordGeo = makeTaperedTube([
            [0, L.waistY - 0.010 * S, L.rWaist + 0.016 * S],
            [0, L.waistY - 0.024 * S, tagZ - 0.004 * S],
            [0, tagY + L.tagH * 0.44, tagZ]
        ], 0.0035 * S, 8, 6);
        animGroup.add(makeMesh('apothecary_tag_cord', cordGeo, matTwine));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 2, 2.3);
        const tagMesh = makeMesh('apothecary_tag_card', tagGeo, matParchment);
        tagMesh.position.set(0, tagY, tagZ);
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('apothecary_tag_label', tagMesh, matTagDecal, [L.tagW * 0.86, L.tagH * 0.86], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const sealGeo = makeLatheProfile([
            [0, 0],
            [0.014 * S, 0],
            [0.015 * S, 0.005 * S],
            [0.011 * S, 0.008 * S],
            [0, 0.007 * S]
        ], 12);
        const sealMesh = makeMesh('apothecary_wax_seal', sealGeo, matWax);
        sealMesh.rotation.x = Math.PI * 0.5;
        sealMesh.position.set(0, tagY + L.tagH * 0.46, tagZ + L.tagD * 0.5 + 0.001 * S);
        animGroup.add(sealMesh);
        sealGeo.dispose();

        const vialPivot = mountPivotAtLocal('vial_mount_offset', animGroup, [L.rWaist + 0.032 * S, L.waistY + 0.010 * S, 0.028 * S], null);
        vialPivot.rotation.set(0.10, 0, -0.26);

        const vialGlassGeo = makeLatheProfile([
            [0, 0],
            [L.rVial * 0.72, 0],
            [L.rVial, L.vialH * 0.45],
            [L.rVial * 0.55, L.vialH * 0.78],
            [L.rVial * 0.55, L.vialH],
            [L.rVial * 0.72, L.vialH],
            [L.rVial * 0.42, L.vialH],
            [L.rVial * 0.42, L.vialH * 0.78]
        ], 14);
        vialPivot.add(markNamedPart(makeMesh('mini_vial_glass', vialGlassGeo, matVialGlass, false)));
        vialGlassGeo.dispose();

        const vialLiqGeo = makeLatheProfile([
            [0, 0.012 * S],
            [L.rVial * 0.68, 0.012 * S],
            [L.rVial * 0.84, L.vialH * 0.45],
            [L.rVial * 0.64, L.vialH * 0.64],
            [0, L.vialH * 0.64]
        ], 12);
        vialPivot.add(makeMesh('mini_vial_liquid', vialLiqGeo, matBlossom, false));
        vialLiqGeo.dispose();

        const vialCorkGeo = makeLatheProfile([
            [0, L.vialH * 0.76],
            [L.rVial * 0.42, L.vialH * 0.76],
            [L.rVial * 0.56, L.vialH + 0.016 * S],
            [0, L.vialH + 0.018 * S]
        ], 10);
        vialPivot.add(makeMesh('mini_vial_cork', vialCorkGeo, matCork));
        vialCorkGeo.dispose();

        const vialRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rVial * 0.96, L.vialH * 0.34],
            [L.rVial * 1.18, L.vialH * 0.36],
            [L.rVial * 1.18, L.vialH * 0.50],
            [L.rVial * 0.96, L.vialH * 0.52]
        ], 12));
        vialPivot.add(makeMesh('mini_vial_brass_ring', vialRingGeo, matBrass));
        vialRingGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bundleH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_herb_bundle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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