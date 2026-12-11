// Asset: yellow_wood_glue_bottle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'yellow_wood_glue_bottle',
    name: 'Yellow Wood Glue Bottle',
    pack: 'crafting_resource',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['crafting_tool', 'fluid_container'],
    sceneTags: ['carpentry', 'wood_glue', 'adhesive', 'crafting', 'woodworking', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic', options: ['classic', 'vintage', 'hazard'] },
        nozzleExt: { type: 'number', group: 'proportion', default: 0.65, min: 0.30, max: 1.00, step: 0.05 },
        fillRatio: { type: 'number', group: 'proportion', default: 0.85, min: 0.20, max: 1.00, step: 0.05 },
        isSqueezed: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard PVA Glue', values: { colorway: 'classic', nozzleExt: 0.65, fillRatio: 0.85, isSqueezed: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Handheld Squeeze', values: { colorway: 'classic', nozzleExt: 0.40, fillRatio: 0.45, isSqueezed: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Workshop Bulk Jug', values: { colorway: 'vintage', nozzleExt: 0.90, fillRatio: 1.00, isSqueezed: false, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glow Carpenter Glue', values: { colorway: 'hazard', nozzleExt: 0.65, fillRatio: 0.75, isSqueezed: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Duty Carpenter Orange', values: { colorway: 'vintage', nozzleExt: 0.75, fillRatio: 0.60, isSqueezed: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_wooden_workbench', 'carpenter_claw_hammer', 'miniature_pine_lumber_stack', 'wooden_clamping_tool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic', 'vintage', 'hazard'], 'classic');
    const nozzleExt = clamp(options.nozzleExt, 0.30, 1.00, 0.65);
    const fillRatio = clamp(options.fillRatio, 0.20, 1.00, 0.85);
    const isSqueezed = options.isSqueezed !== undefined ? Boolean(options.isSqueezed) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, nozzleExt, fillRatio, isSqueezed, nightMode, scale: S });

    const PALETTES = {
        classic: { bottle: '#FFF9E6', cap: '#C93B4B', glue: '#FFF4CE', logo: '#2F6FD6' },
        vintage: { bottle: '#EADBB9', cap: '#3A414A', glue: '#E2C285', logo: '#9C6B3F' },
        hazard: { bottle: '#FFDD00', cap: '#2E333B', glue: '#00E5FF', logo: '#2E333B' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic;

    const L = strictLayout({
        S,
        rBase: 0.08 * S,
        bottleH: 0.22 * S,
        rShoulder: 0.076 * S,
        rNeck: 0.030 * S,
        neckH: 0.035 * S,
        capH: 0.038 * S,
        spoutH: 0.045 * S * nozzleExt
    });

    // 5-Tier PBR Roughness Ladder
    const matBottle = makeMat('mat_glue_bottle', 'primary_surface', { color: pal.bottle, roughness: 0.42, metalness: 0.04, microKind: 'rubber' });
    const matCap = makeMat('mat_glue_cap', 'secondary_trim', { color: pal.cap, roughness: 0.32, metalness: 0.08 });
    const matLogo = makeMat('mat_glue_logo', 'decal_ui', { color: pal.logo, roughness: 0.45, metalness: 0.05 });
    const matLiquid = makeMat('mat_glue_liquid', 'emissive_core', {
        color: pal.glue, roughness: 0.16, metalness: 0.08,
        emissive: pal.glue, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: pal.glue, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glue, nightEmissiveIntensity: 1.50
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic;
        if (matByName.mat_glue_bottle) matByName.mat_glue_bottle.color.set(p.bottle);
        if (matByName.mat_glue_cap) matByName.mat_glue_cap.color.set(p.cap);
        if (matByName.mat_glue_logo) matByName.mat_glue_logo.color.set(p.logo);
        if (matByName.mat_glue_liquid) {
            matByName.mat_glue_liquid.color.set(p.glue);
            setDayEmissive(matByName.mat_glue_liquid, p.glue, 0.25);
            setNightEmissive(matByName.mat_glue_liquid, p.glue, 1.50);
        }
    });

    // 1. Primary Mass - Lathe Profile for Stylized Tapered Bottle Body
    const bottomBevelH = 0.015 * S;
    const shoulderBaseH = L.bottleH - 0.035 * S;
    const bottlePts = [
        [0, 0],
        [L.rBase * 0.75, 0],
        [L.rBase, bottomBevelH],
        [L.rBase * 0.98, L.bottleH * 0.40],
        [L.rShoulder, shoulderBaseH],
        [L.rNeck, L.bottleH],
        [L.rNeck, L.bottleH + L.neckH],
        [L.rNeck * 0.70, L.bottleH + L.neckH],
        [0, L.bottleH + L.neckH]
    ];
    const bottleGeo = makeLatheProfile(bottlePts, 18);
    const bottleMesh = makeMesh('glue_bottle_body', bottleGeo, matBottle);
    if (isSqueezed) {
        bottleMesh.scale.set(1.12, 1.0, 0.72); // Realistically squeezes body on Z-axis
    }
    animGroup.add(markNamedPart(bottleMesh));
    bottleGeo.dispose();

    // 2. Secondary Mass - The Threaded Cap & Fine Applicator Spout
    const capPts = [
        [L.rNeck * 0.75, L.bottleH + L.neckH * 0.15],
        [L.rNeck * 1.15, L.bottleH + L.neckH * 0.15],
        [L.rNeck * 1.15, L.bottleH + L.neckH + L.capH * 0.40],
        [L.rNeck * 0.95, L.bottleH + L.neckH + L.capH * 0.45],
        [L.rNeck * 0.45, L.bottleH + L.neckH + L.capH],
        [0, L.bottleH + L.neckH + L.capH]
    ];
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(capPts, 16));
    const capMesh = makeMesh('glue_bottle_cap', capGeo, matCap);
    animGroup.add(capMesh);
    capGeo.dispose();

    const spoutPts = [
        [L.rNeck * 0.40, L.bottleH + L.neckH + L.capH - 0.002 * S],
        [L.rNeck * 0.38, L.bottleH + L.neckH + L.capH],
        [L.rNeck * 0.14, L.bottleH + L.neckH + L.capH + L.spoutH * 0.90],
        [L.rNeck * 0.14, L.bottleH + L.neckH + L.capH + L.spoutH],
        [0, L.bottleH + L.neckH + L.capH + L.spoutH]
    ];
    const spoutGeo = bakeConvexEdgeHighlight(makeLatheProfile(spoutPts, 12));
    const spoutMesh = makeMesh('glue_bottle_nozzle_spout', spoutGeo, matCap);
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    // 3. Tertiary Detail - Decal Ring & Logo Label
    const labelH = L.bottleH * 0.42;
    const labelBottomY = L.bottleH * 0.24;
    const labelRadius = L.rBase * 0.995;
    const labelPts = [
        [labelRadius, labelBottomY],
        [labelRadius + 0.0018 * S, labelBottomY + 0.003 * S],
        [labelRadius + 0.0018 * S, labelBottomY + labelH - 0.003 * S],
        [labelRadius, labelBottomY + labelH]
    ];
    const labelGeo = makeLatheProfile(labelPts, 18);
    const labelMesh = makeMesh('glue_bottle_brand_label', labelGeo, matLogo);
    if (isSqueezed) {
        labelMesh.scale.set(1.12, 1.0, 0.72);
    }
    animGroup.add(labelMesh);
    labelGeo.dispose();

    // Side grip ribs (Tactile workshop ergonomics)
    const ribGeo = new THREE.BoxGeometry(0.005 * S, 0.08 * S, 0.003 * S);
    for (let i = 0; i < 4; i++) {
        const offsetAng = (i / 4) * Math.PI * 2;
        const rib = makeMesh(`glue_bottle_grip_rib_${i + 1}`, ribGeo, matCap);
        rib.position.set(Math.cos(offsetAng) * L.rBase * 0.96, L.bottleH * 0.45, Math.sin(offsetAng) * L.rBase * 0.96);
        rib.rotation.y = -offsetAng;
        if (isSqueezed) {
            rib.position.x *= 1.12;
            rib.position.z *= 0.72;
        }
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4. Interactive State - A drop of dripping golden/cyan glue hanging from the spout tip
    const dripBaseY = L.bottleH + L.neckH + L.capH + L.spoutH - 0.002 * S;
    const dripH = 0.038 * S * fillRatio;
    const dripPts = [
        [0, dripBaseY],
        [L.rNeck * 0.08, dripBaseY],
        [L.rNeck * 0.06, dripBaseY + dripH * 0.55],
        [L.rNeck * 0.16, dripBaseY + dripH * 0.85],
        [0, dripBaseY + dripH]
    ];
    const dripGeo = makeLatheProfile(dripPts, 12);
    const dripMesh = makeMesh('glue_drip_pva', dripGeo, matLiquid);
    animGroup.add(dripMesh);
    dripGeo.dispose();

    // Sockets & Physics Setup
    addSocket('glue_spout_tip', animGroup, [0, L.bottleH + L.neckH + L.capH + L.spoutH + dripH, 0], [0, 0, 0], { provides: 'fluid_emitter' });
    addSocket('handle_grip', animGroup, [0, L.bottleH * 0.5, 0], [0, 0, 0], { provides: 'hold_hand' });
    addAutoCollider(animGroup, { name: 'col_bottle_hull', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}