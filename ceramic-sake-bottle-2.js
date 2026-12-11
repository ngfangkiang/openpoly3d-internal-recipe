// Asset: ceramic_sake_bottle | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Description: A beautifully crafted ceramic sake bottle (Tokkuri) featuring traditional hand-painted motifs, a wooden cork stopper, and a hanging paper fortune tag (omikuji).

export const meta = {
    id: 'ceramic_sake_bottle',
    name: 'Ceramic Sake Bottle',
    pack: 'feudal_japan',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.20, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['sake', 'bottle', 'tokkuri', 'feudal', 'japan', 'ceramic', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.82, min: 0.30, max: 0.95, step: 0.05 },
        hasHangingTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Traditional Tokkuri', values: { rarity: 'rare', accentColor: '', fillRatio: 0.82, hasHangingTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ochoko Flask', values: { rarity: 'common', accentColor: '', fillRatio: 0.40, hasHangingTag: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Sake Urn', values: { rarity: 'epic', accentColor: '', fillRatio: 0.92, hasHangingTag: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Brew Tokkuri', values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.85, hasHangingTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bold Crimson Sake', values: { rarity: 'rare', accentColor: '#C93B4B', fillRatio: 0.75, hasHangingTag: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['samurai_katana_rack', 'stylized_bento_box', 'koi_fish_pond_tile', 'torii_gate_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.30, 0.95, 0.82);
    const hasHangingTag = options.hasHangingTag !== undefined ? Boolean(options.hasHangingTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasHangingTag, nightMode, scale: S });

    const PALETTES = {
        common: { glaze: '#FFF6E5', trim: '#6E4726', fluid: '#F4C6A8' }, // Earthy clay & clear sake
        rare: { glaze: '#EEF5FB', trim: '#2F6FD6', fluid: '#EEF5FB' },  // Classic blue & white porcelain
        epic: { glaze: '#3A414A', trim: '#D4A24C', fluid: '#FF9E2C' }   // Black stoneware & imperial gold sake
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const accentHex = resolveHex(accentColor, pal.trim);

    const L = strictLayout({ S, rBase: 0.08 * S, rBelly: 0.11 * S, bodyH: 0.22 * S, neckH: 0.11 * S, rNeck: 0.038 * S, rRim: 0.052 * S });

    // Matte Stoneware Base with High PBR Contrast ladder
    const matGlaze = makeMat('mat_sake_glaze', 'primary_surface', {
        color: pal.glaze, roughness: 0.18, metalness: 0.05,
        clearcoat: 0.8, clearcoatRoughness: 0.12
    });
    const matTrim = makeMat('mat_sake_trim', 'secondary_trim', {
        color: accentHex, roughness: 0.22, metalness: 0.08
    });
    const matCork = makeMat('mat_sake_stopper', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.82, metalness: 0.0, microKind: 'cork'
    });
    const matTag = makeMat('mat_sake_tag', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.88, metalness: 0.0, side: THREE.DoubleSide
    });
    const matString = makeMat('mat_sake_string', 'metal_hardware', {
        color: '#6E4726', roughness: 0.75, metalness: 0.1
    });
    const matLiquid = makeMat('mat_sake_liquid', 'emissive_core', {
        color: pal.fluid, roughness: 0.08, metalness: 0.15,
        emissive: pal.fluid, emissiveIntensity: nightMode ? 1.20 : 0.15,
        dayEmissive: pal.fluid, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.fluid, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.trim);
        if (matByName.mat_sake_glaze) matByName.mat_sake_glaze.color.set(p.glaze);
        if (matByName.mat_sake_trim) matByName.mat_sake_trim.color.set(g);
        if (matByName.mat_sake_liquid) {
            matByName.mat_sake_liquid.color.set(p.fluid);
            setDayEmissive(matByName.mat_sake_liquid, p.fluid, 0.15);
            setNightEmissive(matByName.mat_sake_liquid, p.fluid, 1.20);
        }
    });

    const evalOuterR = (y) => {
        if (y < L.bodyH) {
            const u = y / L.bodyH;
            return L.rBase + (L.rBelly - L.rBase) * Math.sin(u * Math.PI * 0.85);
        } else {
            const u = (y - L.bodyH) / L.neckH;
            return L.rNeck + (L.rRim - L.rNeck) * Math.pow(u, 2);
        }
    };

    // --- Ceramic Bottle Body (Tokkuri) ---
    const bottleGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBelly * 0.95, L.bodyH * 0.25],
        [L.rBelly, L.bodyH * 0.60],
        [L.rBelly * 0.70, L.bodyH * 0.90],
        [L.rNeck, L.bodyH],
        [L.rNeck * 0.92, L.bodyH + L.neckH * 0.40],
        [L.rNeck * 0.98, L.bodyH + L.neckH * 0.70],
        [L.rRim * 0.95, L.bodyH + L.neckH * 0.90],
        [L.rRim, L.bodyH + L.neckH],
        [L.rRim * 0.85, L.bodyH + L.neckH],
        [L.rNeck * 0.80, L.bodyH + L.neckH * 0.70],
        [L.rNeck * 0.80, L.bodyH],
        [0, L.bodyH * 0.10]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('tokkuri_ceramic_body', bottleGeo, matGlaze)));
    bottleGeo.dispose();

    // Painted Accent Bands (Glazed on ceramic)
    const bandLowerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalOuterR(L.bodyH * 0.15) * 0.98, L.bodyH * 0.15],
        [evalOuterR(L.bodyH * 0.15) + 0.003 * S, L.bodyH * 0.15],
        [evalOuterR(L.bodyH * 0.22) + 0.003 * S, L.bodyH * 0.22],
        [evalOuterR(L.bodyH * 0.22) * 0.98, L.bodyH * 0.22]
    ], 18));
    animGroup.add(makeMesh('tokkuri_painted_band_lower', bandLowerGeo, matTrim));
    bandLowerGeo.dispose();

    const bandUpperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalOuterR(L.bodyH * 0.75) * 0.98, L.bodyH * 0.75],
        [evalOuterR(L.bodyH * 0.75) + 0.003 * S, L.bodyH * 0.75],
        [evalOuterR(L.bodyH * 0.82) + 0.003 * S, L.bodyH * 0.82],
        [evalOuterR(L.bodyH * 0.82) * 0.98, L.bodyH * 0.82]
    ], 18));
    animGroup.add(makeMesh('tokkuri_painted_band_upper', bandUpperGeo, matTrim));
    bandUpperGeo.dispose();

    // --- Sake Liquid Inner Mesh (for transparent glTF standard depth representation) ---
    const liqTopY = 0.02 * S + (L.bodyH + L.neckH * 0.5) * fillRatio;
    const liqGeo = makeLatheProfile([
        [0, 0.01 * S],
        [L.rBase * 0.85, 0.01 * S],
        [evalOuterR(L.bodyH * 0.40) * 0.94, L.bodyH * 0.40],
        [evalOuterR(liqTopY) * 0.94, liqTopY],
        [0, liqTopY]
    ], 16);
    const liquidMesh = makeMesh('tokkuri_inner_liquid', liqGeo, matLiquid, false);
    liquidMesh.userData.allowFloat = true;
    animGroup.add(markNamedPart(liquidMesh));
    liqGeo.dispose();

    // --- Wooden Cork Stopper ---
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.80],
        [L.rNeck * 0.70, L.bodyH + L.neckH * 0.80],
        [L.rNeck * 0.85, L.bodyH + L.neckH + 0.04 * S],
        [0, L.bodyH + L.neckH + 0.042 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('tokkuri_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    // --- Optional Decorative Hanging Paper Tag (Omikuji) ---
    if (hasHangingTag) {
        // String around the narrow neck
        const knotY = L.bodyH + L.neckH * 0.45;
        const neckR = evalOuterR(knotY);
        const stringPts = [];
        const segs = 16;
        for (let i = 0; i <= segs; i++) {
            const theta = (i / segs) * Math.PI * 2;
            const r = neckR + 0.004 * S;
            stringPts.push([Math.cos(theta) * r, knotY, Math.sin(theta) * r]);
        }
        const stringGeo = makeTaperedTube(stringPts, 0.0025 * S, 6, 6, { profile: 'round' });
        animGroup.add(makeMesh('tokkuri_neck_string', stringGeo, matString));
        stringGeo.dispose();

        // Hanging string leading to paper tag
        const hangingPts = [
            [0, knotY, -neckR - 0.004 * S],
            [-0.015 * S, knotY - 0.03 * S, -neckR - 0.012 * S],
            [-0.02 * S, knotY - 0.06 * S, -neckR - 0.022 * S]
        ];
        const hangStringGeo = makeTaperedTube(hangingPts, 0.002 * S, 6, 6, { profile: 'round' });
        animGroup.add(makeMesh('tokkuri_tag_string', hangStringGeo, matString));
        hangStringGeo.dispose();

        // Paper tag (rotated slightly for natural asymmetry)
        const tagWidth = 0.038 * S;
        const tagHeight = 0.076 * S;
        const tagDepth = 0.003 * S;
        const tag = makeMesh('tokkuri_fortune_tag', makeRoundedBox(tagWidth, tagHeight, tagDepth, 0.001 * S, 1, 1), matTag);
        
        // Positioned safely outside the body's outer bounding radius at tag's height
        const tagY = knotY - 0.09 * S;
        const targetR = evalOuterR(tagY) + 0.018 * S;
        
        tag.position.set(-targetR * 0.65, tagY, -targetR * 0.76);
        tag.rotation.set(0.12, 0.45, -0.15); // Natural aesthetic tilt
        animGroup.add(tag);

        // Small red wax-seal on tag
        const sealGeo = makeLatheProfile([
            [0, 0],
            [0.008 * S, 0],
            [0.010 * S, 0.0015 * S],
            [0.006 * S, 0.003 * S],
            [0, 0.0035 * S]
        ], 8);
        const seal = makeMesh('tokkuri_tag_wax_seal', sealGeo, matTrim);
        seal.position.set(-targetR * 0.65, tagY + 0.015 * S, -targetR * 0.76 + 0.002 * S);
        seal.rotation.set(0.12, 0.45, -0.15);
        animGroup.add(seal);
        sealGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_sake_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}