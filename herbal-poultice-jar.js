// Asset: herbal_poultice_jar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'herbal_poultice_jar',
    name: 'Herbal Poultice Jar',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['herbal', 'poultice', 'jar', 'loot', 'pickup', 'alchemy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poulticeVolume: { type: 'number', group: 'proportion', default: 0.75, min: 0.40, max: 0.90, step: 0.05 },
        hasRopeWrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rare Forest Healing', values: { rarity: 'rare', accentColor: '', poulticeVolume: 0.75, hasRopeWrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Salve Pot', values: { rarity: 'common', accentColor: '', poulticeVolume: 0.40, hasRopeWrap: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Apothecary Tub', values: { rarity: 'epic', accentColor: '', poulticeVolume: 0.90, hasRopeWrap: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Glow Bloom Salve', values: { rarity: 'epic', accentColor: '#00E5FF', poulticeVolume: 0.80, hasRopeWrap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Plain Venom Mash', values: { rarity: 'rare', accentColor: '#FF3B6B', poulticeVolume: 0.60, hasRopeWrap: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_mortar_pestle', 'healing_salve_vial', 'druidic_moss_satchel', 'forest_altar_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poulticeVolume = clamp(options.poulticeVolume, 0.40, 0.90, 0.75);
    const hasRopeWrap = options.hasRopeWrap !== undefined ? Boolean(options.hasRopeWrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, poulticeVolume, hasRopeWrap, nightMode, scale: S });

    const PALETTES = {
        common: { paste: '#4D5E43', jar: '#7E6B5A', cloth: '#C5B59E' },
        rare: { paste: '#3B7A57', jar: '#5C4033', cloth: '#A0522D' },
        epic: { paste: '#4B0082', jar: '#3E3D32', cloth: '#4A3B32' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const pasteHex = resolveHex(accentColor, pal.paste);

    const L = strictLayout({ S, rBelly: 0.16 * S, bodyH: 0.24 * S, neckH: 0.08 * S, rNeck: 0.10 * S });

    const matJar = makeMat('mat_poultice_jar', 'stone_mineral', { color: pal.jar, roughness: 0.72, metalness: 0.08, microKind: 'panel_lines' });
    const matPaste = makeMat('mat_poultice_paste', 'emissive_core', {
        color: pasteHex, roughness: 0.65, metalness: 0.02,
        emissive: pasteHex, emissiveIntensity: nightMode ? 1.20 : 0.20,
        dayEmissive: pasteHex, dayEmissiveIntensity: 0.20, nightEmissive: pasteHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    const matCloth = makeMat('mat_poultice_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold' });
    const matRope = makeMat('mat_poultice_rope', 'wood_natural', { color: '#B59975', roughness: 0.88, metalness: 0.0, microKind: 'cork' });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.paste);
        if (matByName.mat_poultice_jar) matByName.mat_poultice_jar.color.set(p.jar);
        if (matByName.mat_poultice_cloth) matByName.mat_poultice_cloth.color.set(p.cloth);
        if (matByName.mat_poultice_paste) {
            matByName.mat_poultice_paste.color.set(g);
            setDayEmissive(matByName.mat_poultice_paste, g, 0.20);
            setNightEmissive(matByName.mat_poultice_paste, g, 1.20);
        }
    });

    const jarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBelly * 0.75, 0], [L.rBelly, L.bodyH * 0.40], [L.rBelly, L.bodyH * 0.80],
        [L.rNeck, L.bodyH], [L.rNeck, L.bodyH + L.neckH], [L.rNeck * 1.12, L.bodyH + L.neckH],
        [L.rNeck * 0.90, L.bodyH + L.neckH], [L.rNeck * 0.90, L.bodyH], [0, L.bodyH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('poultice_jar_clay', jarGeo, matJar)));
    jarGeo.dispose();

    const pasteTopY = L.bodyH + L.neckH * 0.15;
    const pasteBaseY = L.bodyH - 0.04 * S;
    const pasteGeo = makeLatheProfile([
        [0, pasteBaseY], [L.rNeck * 0.92, pasteBaseY], [L.rNeck * 0.92, pasteTopY], [0, pasteTopY]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('poultice_paste_mash', pasteGeo, matPaste)));
    pasteGeo.dispose();

    const leafGeo = new THREE.ConeGeometry(0.016 * S, 0.048 * S, 4);
    leafGeo.rotateX(Math.PI * 0.35);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 0.66) + 0.15;
        const leaf = makeMesh(`poultice_leaf_accent_${i + 1}`, leafGeo, matPaste, false);
        leaf.position.set(Math.cos(ang) * L.rNeck * 0.45, pasteTopY + 0.005 * S, Math.sin(ang) * L.rNeck * 0.45);
        leaf.rotation.y = -ang;
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    const clothGeo = makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH * 0.40], [L.rNeck * 1.16, L.bodyH + L.neckH * 0.45],
        [L.rNeck * 1.24, L.bodyH + L.neckH + 0.01 * S], [L.rNeck * 0.70, L.bodyH + L.neckH + 0.035 * S],
        [0, L.bodyH + L.neckH + 0.035 * S]
    ], 14);
    animGroup.add(makeMesh('poultice_cloth_cover', clothGeo, matCloth));
    clothGeo.dispose();

    if (hasRopeWrap) {
        const ropeWrapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rNeck * 0.98, L.bodyH + L.neckH * 0.50], [L.rNeck * 1.20, L.bodyH + L.neckH * 0.55],
            [L.rNeck * 1.20, L.bodyH + L.neckH * 0.65], [L.rNeck * 0.98, L.bodyH + L.neckH * 0.70]
        ], 12));
        animGroup.add(makeMesh('poultice_rope_collar', ropeWrapGeo, matRope));
        ropeWrapGeo.dispose();

        const knotMesh = makeMesh('poultice_rope_knot', makeRoundedBox(0.024 * S, 0.032 * S, 0.016 * S, 0.006 * S, 1, 2.5), matRope);
        knotMesh.position.set(L.rNeck * 1.15, L.bodyH + L.neckH * 0.60, 0);
        animGroup.add(knotMesh);

        for (let i = 0; i < 2; i++) {
            const side = i === 0 ? 1 : -1;
            const tasselPts = [
                [L.rNeck * 1.15, L.bodyH + L.neckH * 0.60, 0],
                [L.rNeck * 1.20, L.bodyH + L.neckH * 0.35, side * 0.015 * S],
                [L.rNeck * 1.25, L.bodyH + L.neckH * 0.10, side * 0.028 * S]
            ];
            const tasselGeo = makeTaperedTube(tasselPts, 0.006 * S, 8, 4, { profile: 'strap' });
            animGroup.add(makeMesh(`poultice_rope_tail_${i + 1}`, tasselGeo, matRope));
            tasselGeo.dispose();
        }

        const tagMesh = makeMesh('poultice_wooden_tag', makeRoundedBox(0.036 * S, 0.052 * S, 0.008 * S, 0.003 * S, 1, 2.5), matRope);
        tagMesh.position.set(L.rNeck * 1.18, L.bodyH + L.neckH * 0.28, 0);
        tagMesh.rotation.z = -0.15;
        animGroup.add(tagMesh);
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_poultice_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}