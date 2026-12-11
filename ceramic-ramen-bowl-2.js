// Asset: ceramic_ramen_bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: A high-fidelity, stylized ceramic ramen bowl filled with rich broth, wavy noodles, and artisanal toppings.

export const meta = {
    id: 'ceramic_ramen_bowl',
    name: 'Ceramic Ramen Bowl',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['ramen', 'bowl', 'food', 'japanese', 'ceramic', 'noodle', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        brothType: { type: 'select', group: 'style', default: 'shoyu_amber', options: ['shoyu_amber', 'tonkotsu_white', 'spicy_miso_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.72, min: 0.50, max: 0.90, step: 0.10 },
        hasNoriSheets: { type: 'boolean', group: 'structure', default: true },
        hasEgg: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shoyu Amber Ramen', values: { brothType: 'shoyu_amber', accentColor: '', fillRatio: 0.72, hasNoriSheets: true, hasEgg: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Tonkotsu Bowl', values: { brothType: 'tonkotsu_white', accentColor: '', fillRatio: 0.50, hasNoriSheets: false, hasEgg: true, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Spicy Miso Feast', values: { brothType: 'spicy_miso_red', accentColor: '', fillRatio: 0.90, hasNoriSheets: true, hasEgg: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Spirit Broth', values: { brothType: 'shoyu_amber', accentColor: '#00E5FF', fillRatio: 0.75, hasNoriSheets: true, hasEgg: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Eggless Shoyu', values: { brothType: 'shoyu_amber', accentColor: '', fillRatio: 0.60, hasNoriSheets: true, hasEgg: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'golden_artisan_desk', 'golden_ui_trophy', 'golden_medieval_tavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const brothType = pick(options.brothType, ['shoyu_amber', 'tonkotsu_white', 'spicy_miso_red'], 'shoyu_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.50, 0.90, 0.72);
    const hasNoriSheets = options.hasNoriSheets !== undefined ? Boolean(options.hasNoriSheets) : true;
    const hasEgg = options.hasEgg !== undefined ? Boolean(options.hasEgg) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ brothType, accentColor, fillRatio, hasNoriSheets, hasEgg, nightMode, scale: S });

    const PALETTES = {
        shoyu_amber: { broth: '#D27D2D', glow: '#FF9E2C', bowlOuter: '#E13B45', bowlInner: '#FFF6E5' },
        tonkotsu_white: { broth: '#ECE1C4', glow: '#FFE8A3', bowlOuter: '#334155', bowlInner: '#EEF5FB' },
        spicy_miso_red: { broth: '#C23D25', glow: '#FF3B6B', bowlOuter: '#1E293B', bowlInner: '#FFF6E5' }
    };
    const pal = PALETTES[brothType] || PALETTES.shoyu_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bowlH: 0.12 * S,
        rRim: 0.16 * S,
        rFoot: 0.08 * S,
        footH: 0.016 * S
    });

    // Materials
    const matBowlOuter = makeMat('mat_bowl_exterior', 'primary_surface', { color: pal.bowlOuter, roughness: 0.15, metalness: 0.05, hdrClearcoat: 0.80 });
    const matBowlInner = makeMat('mat_bowl_interior', 'secondary_trim', { color: pal.bowlInner, roughness: 0.12, metalness: 0.02, hdrClearcoat: 0.85 });
    const matBroth = makeMat('mat_ramen_broth', 'emissive_core', {
        color: pal.broth, roughness: 0.08, metalness: 0.10,
        emissive: pal.broth, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: pal.broth, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matNoodles = makeMat('mat_ramen_noodles', 'organic_skin', { color: '#FFE082', roughness: 0.65, metalness: 0.02 });
    const matEggWhite = makeMat('mat_ramen_egg_white', 'organic_skin', { color: '#FFFDE7', roughness: 0.40, metalness: 0.0 });
    const matEggYolk = makeMat('mat_ramen_egg_yolk', 'organic_skin', { color: '#FF8F00', roughness: 0.20, metalness: 0.0, emissive: '#FF8F00', emissiveIntensity: nightMode ? 0.80 : 0.0 });
    const matNori = makeMat('mat_ramen_nori', 'cloth_accent', { color: '#1B241D', roughness: 0.85, metalness: 0.0 });
    const matNarutoRed = makeMat('mat_ramen_naruto_red', 'cloth_accent', { color: '#FF4081', roughness: 0.50, metalness: 0.0 });
    const matNarutoWhite = makeMat('mat_ramen_naruto_white', 'organic_skin', { color: '#FDFEFE', roughness: 0.52, metalness: 0.0 });
    const matScallion = makeMat('mat_ramen_scallion', 'primary_surface', { color: '#4CAF50', roughness: 0.70, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.brothType] || PALETTES.shoyu_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bowl_exterior) matByName.mat_bowl_exterior.color.set(p.bowlOuter);
        if (matByName.mat_bowl_interior) matByName.mat_bowl_interior.color.set(p.bowlInner);
        if (matByName.mat_ramen_broth) {
            matByName.mat_ramen_broth.color.set(p.broth);
            setDayEmissive(matByName.mat_ramen_broth, p.broth, 0.20);
            setNightEmissive(matByName.mat_ramen_broth, g, 1.50);
        }
    });

    // 1. Exterior Ceramic Bowl
    const bowlOuterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot, L.footH],
        [L.rFoot + 0.01 * S, L.footH], [L.rRim, L.bowlH - 0.01 * S], [L.rRim, L.bowlH]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('ramen_bowl_exterior', bowlOuterGeo, matBowlOuter)));
    bowlOuterGeo.dispose();

    // 2. Interior Ceramic Bowl Liner
    const bowlInnerGeo = makeLatheProfile([
        [0, L.footH + 0.008 * S], [L.rFoot - 0.006 * S, L.footH + 0.008 * S],
        [L.rRim - 0.008 * S, L.bowlH - 0.006 * S], [L.rRim - 0.004 * S, L.bowlH]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('ramen_bowl_interior', bowlInnerGeo, matBowlInner, false)));
    bowlInnerGeo.dispose();

    // 3. Soup Broth
    const brothY = L.footH + 0.012 * S + (L.bowlH - L.footH - 0.024 * S) * fillRatio;
    const brothR = L.rFoot + (L.rRim - L.rFoot) * ((brothY - L.footH) / (L.bowlH - L.footH));
    const brothGeo = makeLatheProfile([
        [0, L.footH + 0.012 * S], [brothR * 0.96, brothY], [0, brothY]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('ramen_broth', brothGeo, matBroth, false)));
    brothGeo.dispose();

    // 4. Wavy Chibi Noodles (Clustered concentric strands popping out of broth)
    const noodleRingGeo = new THREE.TorusGeometry(brothR * 0.54, 0.014 * S, 8, 20);
    const noodleGroup = makeMesh('ramen_noodle_mesh', noodleRingGeo, matNoodles);
    noodleGroup.position.set(0, brothY - 0.004 * S, 0);
    noodleGroup.rotation.x = Math.PI / 2;
    animGroup.add(noodleGroup);
    noodleRingGeo.dispose();

    const noodleRingGeo2 = new THREE.TorusGeometry(brothR * 0.32, 0.012 * S, 8, 16);
    const noodleGroup2 = makeMesh('ramen_noodle_mesh_inner', noodleRingGeo2, matNoodles);
    noodleGroup2.position.set(0.01 * S, brothY - 0.002 * S, 0.01 * S);
    noodleGroup2.rotation.x = Math.PI / 2;
    animGroup.add(noodleGroup2);
    noodleRingGeo2.dispose();

    // 5. Nori Seaweed Sheets (Asymmetric back-left garnish sticking up)
    if (hasNoriSheets) {
        const noriSheetGeo = makeRoundedBox(0.046 * S, 0.082 * S, 0.008 * S, 0.002 * S, 1, 2.5);
        for (let i = 0; i < 2; i++) {
            const sheet = makeMesh(`ramen_nori_sheet_${i + 1}`, noriSheetGeo, matNori);
            const ang = Math.PI * 1.15 + (i * 0.22);
            const r = brothR * 0.88;
            sheet.position.set(Math.cos(ang) * r, brothY + 0.024 * S, Math.sin(ang) * r);
            sheet.rotation.set(0.24, -ang - Math.PI / 2, -0.15);
            animGroup.add(sheet);
        }
        noriSheetGeo.dispose();
    }

    // 6. Half Soft-Boiled Egg (Flat cut resting on broth)
    if (hasEgg) {
        const eggWhiteGeo = new THREE.SphereGeometry(0.034 * S, 14, 10);
        const eggWhite = makeMesh('ramen_egg_white', eggWhiteGeo, matEggWhite);
        eggWhite.scale.set(1.0, 0.58, 1.25);
        eggWhite.rotation.set(0.22, 0.65, 0.12);
        eggWhite.position.set(brothR * 0.40, brothY + 0.006 * S, brothR * 0.35);
        animGroup.add(eggWhite);
        eggWhiteGeo.dispose();

        const eggYolkGeo = new THREE.SphereGeometry(0.018 * S, 12, 8);
        const eggYolk = makeMesh('ramen_egg_yolk', eggYolkGeo, matEggYolk);
        eggYolk.scale.set(1.0, 0.5, 1.0);
        eggYolk.rotation.set(0.22, 0.65, 0.12);
        eggYolk.position.set(brothR * 0.38, brothY + 0.012 * S, brothR * 0.32);
        animGroup.add(eggYolk);
        eggYolkGeo.dispose();
    }

    // 7. Narutomaki Fish Cake (Chibi swirl, concentric lathe profile)
    const narutoWhiteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.008 * S], [0, 0.008 * S]
    ], 10));
    const narutoMesh = makeMesh('ramen_naruto_base', narutoWhiteGeo, matNarutoWhite);
    narutoMesh.rotation.set(Math.PI / 2 - 0.1, 0, 0.45);
    narutoMesh.position.set(-brothR * 0.40, brothY + 0.006 * S, -brothR * 0.15);
    animGroup.add(narutoMesh);
    narutoWhiteGeo.dispose();

    const narutoSwirlGeo = makeLatheProfile([
        [0.008 * S, 0.0085 * S], [0.014 * S, 0.0085 * S], [0.014 * S, 0.009 * S], [0.008 * S, 0.009 * S]
    ], 8);
    const narutoSwirlMesh = makeMesh('ramen_naruto_swirl', narutoSwirlGeo, matNarutoRed);
    narutoSwirlMesh.rotation.set(Math.PI / 2 - 0.1, 0, 0.45);
    narutoSwirlMesh.position.set(-brothR * 0.40, brothY + 0.006 * S, -brothR * 0.15);
    animGroup.add(narutoSwirlMesh);
    narutoSwirlGeo.dispose();

    // 8. Scattered Green Scallions / Green Onion (Small cylinders)
    const scallionGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.004 * S, 8);
    const scallionOffsets = [
        [-0.03, 0.04], [0.04, -0.05], [-0.01, -0.06], [0.05, 0.03], [-0.06, 0.01]
    ];
    for (let i = 0; i < scallionOffsets.length; i++) {
        const offset = scallionOffsets[i];
        const sx = offset[0] * S;
        const sz = offset[1] * S;
        const scallion = makeMesh(`ramen_scallion_${i + 1}`, scallionGeo, matScallion);
        scallion.position.set(sx, brothY + 0.005 * S, sz);
        scallion.rotation.set(0.1 + (i * 0.15), 0.2 + (i * 0.4), 0.15 * (i % 2 === 0 ? 1 : -1));
        animGroup.add(scallion);
    }
    scallionGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.bowlH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ramen_bowl_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}