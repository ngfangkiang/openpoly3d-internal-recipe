// Asset: golden_frothy_ale_flagon | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | RigClass: handheld_showcase | Shading: hybrid
export const meta = {
    id: 'golden_frothy_ale_flagon',
    name: 'Golden Frothy Ale Flagon',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['flagon', 'drink', 'beverage', 'beer', 'food', 'tavern', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.73 },
    parameters: {
        brewType: { type: 'select', group: 'style', default: 'lager', options: ['lager', 'stout', 'amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.50, max: 0.90, step: 0.08 },
        hasMetalBands: { type: 'boolean', group: 'structure', default: true },
        hasFoamOverflow: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frothy Lager Flagon', values: { brewType: 'lager', accentColor: '', fillRatio: 0.78, hasMetalBands: true, hasFoamOverflow: true, scale: 1.0 } },
        compact_min: { label: 'Small Stout Mug', values: { brewType: 'stout', accentColor: '', fillRatio: 0.62, hasMetalBands: false, hasFoamOverflow: false, scale: 0.85 } },
        grand_max: { label: 'Grand Tavern Tankard', values: { brewType: 'amber', accentColor: '', fillRatio: 0.90, hasMetalBands: true, hasFoamOverflow: true, scale: 1.20 } },
        night_or_state: { label: 'Glow Brew Tankard', values: { brewType: 'lager', accentColor: '#00E5FF', fillRatio: 0.82, hasMetalBands: true, hasFoamOverflow: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Timber Stein', values: { brewType: 'amber', accentColor: '#FF9E2C', fillRatio: 0.70, hasMetalBands: false, hasFoamOverflow: true, scale: 1.0 } }
    },
    relatedAssets: ['golden_medieval_tavern', 'golden_vinyl_ranger', 'stylized_treasure_chest', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const brewType = pick(options.brewType, ['lager', 'stout', 'amber'], 'lager');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.50, 0.90, 0.78);
    const hasMetalBands = options.hasMetalBands !== undefined ? Boolean(options.hasMetalBands) : true;
    const hasFoamOverflow = options.hasFoamOverflow !== undefined ? Boolean(options.hasFoamOverflow) : true;
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ brewType, accentColor, fillRatio, hasMetalBands, hasFoamOverflow, scale: S });

    const PALETTES = {
        lager: { liquid: '#FF9E2C', timber: '#9C6B3F', iron: '#8E99A8', foam: '#FFF6E5' },
        stout: { liquid: '#422B1E', timber: '#5A3A22', iron: '#3A414A', foam: '#EEF5FB' },
        amber: { liquid: '#C95B24', timber: '#6E4726', iron: '#D4A24C', foam: '#FFF6E5' }
    };
    const pal = PALETTES[brewType] || PALETTES.lager;
    const brewHex = resolveHex(accentColor, pal.liquid);

    const L = strictLayout({
        S,
        baseR: 0.11 * S,
        topR: 0.09 * S,
        tankardH: 0.28 * S,
        rimThick: 0.012 * S,
        handleOuterD: 0.11 * S
    });

    // Material setup matching 5-Tier PBR Ladder
    const matWood = makeMat('mat_flagon_wood', 'wood_natural', { color: pal.timber, roughness: 0.76, metalness: 0.03, microKind: 'bark' });
    const matIron = makeMat('mat_flagon_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matLiquid = makeMat('mat_flagon_liquid', 'emissive_core', {
        color: brewHex, roughness: 0.12, metalness: 0.05,
        emissive: brewHex, emissiveIntensity: 0.40,
        dayEmissive: brewHex, dayEmissiveIntensity: 0.40, nightEmissive: brewHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matFoam = makeMat('mat_flagon_foam', 'primary_surface', { color: pal.foam, roughness: 0.90, metalness: 0.01, microKind: 'cork' });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.brewType] || PALETTES.lager;
        const b = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_flagon_wood) matByName.mat_flagon_wood.color.set(p.timber);
        if (matByName.mat_flagon_iron) matByName.mat_flagon_iron.color.set(p.iron);
        if (matByName.mat_flagon_foam) matByName.mat_flagon_foam.color.set(p.foam);
        if (matByName.mat_flagon_liquid) {
            matByName.mat_flagon_liquid.color.set(b);
            setDayEmissive(matByName.mat_flagon_liquid, b, 0.40);
            setNightEmissive(matByName.mat_flagon_liquid, b, 1.25);
        }
    });

    // Step 1: Flagon main body (Lathed Wooden Stein base)
    const wallROuter = (y) => L.baseR + (L.topR - L.baseR) * (y / L.tankardH);
    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.baseR, 0],
        [L.baseR + 0.008 * S, 0.015 * S],
        [wallROuter(L.tankardH * 0.5), L.tankardH * 0.5],
        [L.topR + 0.008 * S, L.tankardH - 0.015 * S],
        [L.topR, L.tankardH],
        [L.topR - L.rimThick, L.tankardH],
        [wallROuter(L.tankardH * 0.5) - L.rimThick, L.tankardH * 0.5],
        [L.baseR - L.rimThick, 0.015 * S],
        [0, 0.015 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('flagon_wood_body', bodyGeo, matWood)));
    bodyGeo.dispose();

    // Step 2: Liquid Mesh (Inside the Tankard)
    const liqTopY = (L.tankardH - 0.02 * S) * fillRatio;
    const rLiqOuter = wallROuter(liqTopY) - L.rimThick - 0.002 * S;
    const liquidGeo = makeLatheProfile([
        [0, 0.016 * S],
        [L.baseR - L.rimThick - 0.002 * S, 0.016 * S],
        [wallROuter(liqTopY * 0.5) - L.rimThick - 0.002 * S, liqTopY * 0.5],
        [rLiqOuter, liqTopY],
        [0, liqTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('flagon_inner_brew', liquidGeo, matLiquid, false)));
    liquidGeo.dispose();

    // Step 3: Handle (Tavern Style curved handle)
    const handlePts = [];
    const steps = 6;
    const startY = L.tankardH * 0.22;
    const endY = L.tankardH * 0.82;
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = startY + (endY - startY) * t;
        const radOuter = wallROuter(y);
        const loopOut = Math.sin(t * Math.PI) * L.handleOuterD;
        handlePts.push([
            0,
            y,
            -(radOuter + loopOut + 0.004 * S)
        ]);
    }
    const handleGeo = makeTaperedTube(handlePts, 0.018 * S, 12, 6, { profile: 'strap' });
    animGroup.add(markNamedPart(makeMesh('flagon_wooden_handle', handleGeo, matWood)));
    handleGeo.dispose();

    // Step 4: Metal Bands
    if (hasMetalBands) {
        const bandThick = 0.005 * S;
        const bandW = 0.018 * S;

        // Bottom Band
        const botY = L.tankardH * 0.12;
        const rBot = wallROuter(botY);
        const botBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBot, botY - bandW * 0.5],
            [rBot + bandThick, botY - bandW * 0.5],
            [rBot + bandThick, botY + bandW * 0.5],
            [rBot, botY + bandW * 0.5]
        ], 18));
        animGroup.add(makeMesh('flagon_metal_band_bot', botBandGeo, matIron));
        botBandGeo.dispose();

        // Top Band
        const topY = L.tankardH * 0.78;
        const rTop = wallROuter(topY);
        const topBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rTop, topY - bandW * 0.5],
            [rTop + bandThick, topY - bandW * 0.5],
            [rTop + bandThick, topY + bandW * 0.5],
            [rTop, topY + bandW * 0.5]
        ], 18));
        animGroup.add(makeMesh('flagon_metal_band_top', topBandGeo, matIron));
        topBandGeo.dispose();

        // Little metal rivets on the bands
        const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        for (let j = 0; j < 6; j++) {
            const ang = (j / 6) * Math.PI * 2;
            const c = Math.cos(ang), s = Math.sin(ang);
            // Avoid clipping directly into the handle on the rear (-Z)
            if (ang > Math.PI * 0.8 && ang < Math.PI * 1.2) continue;

            const rRivetB = wallROuter(botY) + bandThick * 0.5;
            const rRivetT = wallROuter(topY) + bandThick * 0.5;

            const rivetB = makeMesh(`flagon_rivet_bot_${j}`, rivetGeo, matIron);
            rivetB.position.set(c * rRivetB, botY, s * rRivetB);
            animGroup.add(rivetB);

            const rivetT = makeMesh(`flagon_rivet_top_${j}`, rivetGeo, matIron);
            rivetT.position.set(c * rRivetT, topY, s * rRivetT);
            animGroup.add(rivetT);
        }
        rivetGeo.dispose();
    }

    // Step 5: Large Mounded Foam Head & Dripping Foam Droplets
    const capY = liqTopY + 0.005 * S;
    const rCap = wallROuter(capY);

    const foamHeadGeo = makeLatheProfile([
        [0, capY],
        [rCap - 0.004 * S, capY],
        [rCap + 0.010 * S, capY + 0.012 * S],
        [rCap - 0.004 * S, capY + 0.026 * S],
        [rCap * 0.62, capY + 0.045 * S],
        [0, capY + 0.052 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('flagon_foam_head', foamHeadGeo, matFoam)));
    foamHeadGeo.dispose();

    // Extra organic foam dollops piled up on the head
    const bubbleGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
    const foamPiles = [
        [1, 0.02, capY + 0.038 * S, -0.01, 1.0],
        [2, -0.03, capY + 0.035 * S, 0.02, 0.85],
        [3, -0.01, capY + 0.046 * S, -0.03, 0.70],
        [4, 0.04, capY + 0.032 * S, 0.03, 0.90]
    ];
    for (const [fi, fx, fy, fz, fs] of foamPiles) {
        const pile = makeMesh(`flagon_foam_cloud_${fi}`, bubbleGeo, matFoam);
        pile.position.set(fx * S, fy, fz * S);
        pile.scale.setScalar(fs);
        animGroup.add(pile);
    }
    bubbleGeo.dispose();

    // Foam dripping over the lip of the tankard
    if (hasFoamOverflow) {
        const dripGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        const drips = [
            // front drip
            [1, Math.cos(0.2) * rCap, capY + 0.005 * S, Math.sin(0.2) * rCap, 1.0, 1.3],
            [2, Math.cos(0.2) * (rCap + 0.004 * S), capY - 0.020 * S, Math.sin(0.2) * (rCap + 0.004 * S), 0.75, 1.0],
            // side drip
            [3, Math.cos(1.8) * rCap, capY + 0.002 * S, Math.sin(1.8) * rCap, 0.9, 1.1],
            [4, Math.cos(1.8) * (rCap + 0.003 * S), capY - 0.012 * S, Math.sin(1.8) * (rCap + 0.003 * S), 0.65, 0.8]
        ];
        for (const [di, dx, dy, dz, ds, dyScale] of drips) {
            const drip = makeMesh(`flagon_foam_drip_${di}`, dripGeo, matFoam);
            drip.position.set(dx, dy, dz);
            drip.scale.set(ds, ds * dyScale, ds);
            animGroup.add(drip);
        }
        dripGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.tankardH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_flagon_main', type: 'cylinder', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}