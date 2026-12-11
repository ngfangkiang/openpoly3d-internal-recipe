// Asset: dragon_scale_plate | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted draconic armor scale plate on a forged display cradle with shingled scale tiers & ember core
export const meta = {
    id: 'dragon_scale_plate',
    name: 'Dragon Scale Plate',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_material', 'legendary_drop'],
    sceneTags: ['dragon', 'scale', 'plate', 'armor_shard', 'loot', 'pickup', 'crafting', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'crimson_drake', options: ['crimson_drake', 'emerald_wyrm', 'obsidian_elder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plateWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        scaleRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasForgeClasp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Drake Plate', values: { rarity: 'crimson_drake', accentColor: '', plateWidth: 1.0, scaleRows: 3, hasForgeClasp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raw Wyrm Shard', values: { rarity: 'emerald_wyrm', accentColor: '', plateWidth: 0.85, scaleRows: 2, hasForgeClasp: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Elder Greatplate', values: { rarity: 'obsidian_elder', accentColor: '', plateWidth: 1.25, scaleRows: 4, hasForgeClasp: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Ember-Forged Night', values: { rarity: 'obsidian_elder', accentColor: '#FF9E2C', plateWidth: 1.05, scaleRows: 3, hasForgeClasp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unbound Wyrm Scales', values: { rarity: 'emerald_wyrm', accentColor: '#00E5FF', plateWidth: 1.15, scaleRows: 4, hasForgeClasp: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dragon_bone_greatsword', 'wyrmfire_elixir_flask', 'forged_knight_helm', 'ancient_anvil_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['crimson_drake', 'emerald_wyrm', 'obsidian_elder'], 'crimson_drake');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plateWidth = clamp(options.plateWidth, 0.85, 1.25, 1.0);
    const scaleRows = clampInt(options.scaleRows, 2, 4, 3);
    const hasForgeClasp = options.hasForgeClasp !== undefined ? Boolean(options.hasForgeClasp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, plateWidth, scaleRows, hasForgeClasp, nightMode, scale: S });

    const PALETTES = {
        crimson_drake: { scale: '#B8323A', scaleAlt: '#8B222A', ridge: '#D9A875', leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', core: '#FF9E2C' },
        emerald_wyrm: { scale: '#2E7D52', scaleAlt: '#1F5A3B', ridge: '#C9BA8D', leather: '#4D3624', iron: '#3E464D', brass: '#C8A656', core: '#00E5FF' },
        obsidian_elder: { scale: '#343844', scaleAlt: '#242731', ridge: '#8E8899', leather: '#3F2B24', iron: '#4B525E', brass: '#E0AE52', core: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.crimson_drake;
    const coreHex = resolveHex(accentColor, pal.core);

    const rarityMap = { crimson_drake: 'epic', emerald_wyrm: 'rare', obsidian_elder: 'legendary' };
    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[rarity] || 'epic'
    });

    const L = strictLayout({
        S,
        plateW: 0.34 * S * plateWidth,
        plateH: 0.38 * S,
        plateThick: 0.024 * S,
        standW: 0.30 * S * plateWidth,
        standH: 0.052 * S,
        standD: 0.22 * S,
        plaqueW: 0.13 * S,
        plaqueH: 0.032 * S,
        tiltRad: -0.22,
        rCore: 0.034 * S,
        rRivet: 0.011 * S,
        rClaw: 0.014 * S
    });

    const matScale = makeMat('mat_dragon_scale', 'primary_surface', {
        color: pal.scale, roughness: 0.34, metalness: 0.16, hdrMetalness: 0.28, microKind: 'scales'
    });
    const matScaleAlt = makeMat('mat_dragon_scale_alt', 'primary_surface', {
        color: pal.scaleAlt, roughness: 0.38, metalness: 0.14, hdrMetalness: 0.26, microKind: 'scales'
    });
    const matRidge = makeMat('mat_scale_ridge', 'organic_skin', {
        color: pal.ridge, roughness: 0.58, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_leather_backing', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matIron = makeMat('mat_iron_stand', 'secondary_trim', {
        color: pal.iron, roughness: 0.48, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_clasp', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCore = makeMat('mat_ember_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plate_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2F38';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, Math.floor(h * 0.08));
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6C27A';
        ctx.font = `bold ${Math.floor(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DRACO FORGE', w * 0.5, h * 0.52, w - 40);
    }, { width: 256, height: 64, roughness: 0.38, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.crimson_drake;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_dragon_scale) matByName.mat_dragon_scale.color.set(p.scale);
        if (matByName.mat_dragon_scale_alt) matByName.mat_dragon_scale_alt.color.set(p.scaleAlt);
        if (matByName.mat_scale_ridge) matByName.mat_scale_ridge.color.set(p.ridge);
        if (matByName.mat_leather_backing) matByName.mat_leather_backing.color.set(p.leather);
        if (matByName.mat_iron_stand) matByName.mat_iron_stand.color.set(p.iron);
        if (matByName.mat_brass_clasp) matByName.mat_brass_clasp.color.set(p.brass);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(c);
            setDayEmissive(matByName.mat_ember_core, c, 0.30);
            setNightEmissive(matByName.mat_ember_core, c, 1.45);
        }
    });

    // Forged display cradle seated flat on y = 0
    const standBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH, L.standD, 0.012 * S, 2, 2.4, 0.92));
    const standBase = markNamedPart(makeMesh('plate_stand_base', standBaseGeo, matIron));
    standBase.position.set(0, L.standH * 0.5, 0);
    animGroup.add(standBase);
    standBaseGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.78, 0.028 * S, 0.032 * S, 0.008 * S, 2, 2.4));
    const frontLip = makeMesh('plate_stand_lip', lipGeo, matBrass);
    frontLip.position.set(0, L.standH + 0.008 * S, L.standD * 0.36);
    animGroup.add(frontLip);
    lipGeo.dispose();

    const plaqueGeo = makeRoundedBox(L.plaqueW, L.plaqueH, 0.012 * S, 0.003 * S, 1, 2.5);
    const plaqueMesh = makeMesh('plate_stand_plaque', plaqueGeo, matBrass);
    plaqueMesh.position.set(0, L.standH * 0.48, L.standD * 0.5 + 0.004 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();
    mountSurfaceDecal('plate_plaque_decal', plaqueMesh, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.78], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const footGeo = makeRoundedBox(0.056 * S, 0.024 * S, L.standD * 0.84, 0.008 * S, 2, 2.4);
        const foot = makeMesh(`plate_stand_foot_${side}`, footGeo, matBrass);
        foot.position.set(sgn * (L.standW * 0.46), 0.012 * S, 0);
        animGroup.add(foot);
        footGeo.dispose();

        const strutGeo = makeTaperedTube([
            [sgn * L.standW * 0.30, L.standH * 0.72, -L.standD * 0.36],
            [sgn * L.standW * 0.28, L.standH + L.plateH * 0.34, -L.standD * 0.24],
            [sgn * L.standW * 0.26, L.standH + L.plateH * 0.56, -L.standD * 0.06]
        ], [0.014 * S, 0.011 * S, 0.009 * S], 10, 6);
        animGroup.add(makeMesh(`plate_rear_strut_${side}`, strutGeo, matIron));
        strutGeo.dispose();
    }

    // Tilted hero plate assembly anchored solidly into the cradle
    const plateOffset = makeOffsetGroup(animGroup, 'plate_tilt_offset', {
        rot: [L.tiltRad, 0, 0],
        pos: [0, L.standH + L.plateH * 0.47, 0.012 * S]
    });

    // Curved leather armor backing + rear harness details (back_34 polish)
    const backingGeo = makeCurvedPatch(L.plateW * 0.94, L.plateH * 0.96, L.plateThick, 1.35 / S, 0.42 / S, { segX: 10, segY: 8, oval: 0.35 });
    const backingMesh = markNamedPart(makeMesh('plate_leather_backing', backingGeo, matLeather));
    plateOffset.add(backingMesh);
    backingGeo.dispose();

    const spineRibGeo = makeTaperedTube([
        [0, -L.plateH * 0.40, -L.plateThick * 0.55],
        [0, 0, -L.plateThick * 0.72],
        [0, L.plateH * 0.40, -L.plateThick * 0.55]
    ], [0.014 * S, 0.019 * S, 0.012 * S], 10, 6, { profile: 'd_trim' });
    plateOffset.add(makeMesh('plate_rear_spine', spineRibGeo, matIron));
    spineRibGeo.dispose();

    for (const [si, sy] of [[1, 0.16], [2, -0.16]]) {
        const strapPts = [];
        for (let k = -3; k <= 3; k++) {
            const frac = k / 3;
            const x = frac * L.plateW * 0.42;
            const zCurve = -L.plateThick * 0.62 - (frac * frac) * 0.024 * S;
            strapPts.push([x, sy * L.plateH, zCurve]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 10, 6, { profile: 'strap', aspect: 0.35 });
        plateOffset.add(makeMesh(`plate_rear_strap_${si}`, strapGeo, matLeather));
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.016 * S, 0.005 * S, 1, 2.4));
        const buckle = makeMesh(`plate_rear_buckle_${si}`, buckleGeo, matBrass);
        buckle.position.set(0.055 * S, sy * L.plateH, -L.plateThick * 0.76);
        plateOffset.add(buckle);
        buckleGeo.dispose();
    }

    // Sculpted hexagonal kite dragon scale silhouette helper (local to buildAsset)
    const makeScalePts = (w, h) => [
        [0, -h * 0.56],
        [w * 0.44, -h * 0.12],
        [w * 0.50, h * 0.24],
        [w * 0.22, h * 0.48],
        [-w * 0.22, h * 0.48],
        [-w * 0.50, h * 0.24],
        [-w * 0.44, -h * 0.12]
    ];

    // Shingled overlapping dragon scale rows (structure knob drives row count)
    const rowTopY = L.plateH * 0.30;
    const rowBotY = -L.plateH * 0.34;
    for (let r = 0; r < scaleRows; r++) {
        const tRow = scaleRows === 1 ? 0.5 : r / (scaleRows - 1);
        const yRow = rowTopY + (rowBotY - rowTopY) * tRow;
        const cols = r === scaleRows - 1 ? 3 : (r % 2 === 0 ? 3 : 4);
        const rowSpanW = L.plateW * (0.78 - tRow * 0.18);
        const scW = (rowSpanW / cols) * 1.18;
        const scH = (L.plateH / (scaleRows + 0.65)) * 1.24;
        const scGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeScalePts(scW, scH), 0.018 * S, 0.005 * S, { bevelSegments: 2 }));

        for (let c = 0; c < cols; c++) {
            const uCol = cols === 1 ? 0 : (c / (cols - 1)) * 2 - 1;
            const xPos = uCol * (rowSpanW * 0.44);
            const zCurve = L.plateThick * 0.42 + (scaleRows - r) * 0.010 * S - (uCol * uCol) * 0.022 * S;
            const useAlt = (r + c) % 2 === 1;
            const scMesh = makeMesh(`dragon_scale_r${r + 1}_c${c + 1}`, scGeo, useAlt ? matScaleAlt : matScale);
            scMesh.position.set(xPos, yRow, zCurve);
            scMesh.rotation.set(-0.08 + (rand() - 0.5) * 0.04, -uCol * 0.22, (rand() - 0.5) * 0.05);
            plateOffset.add(scMesh);
        }
        scGeo.dispose();
    }

    // Central hero Elder Crest Scale + dorsal keel ridge
    const crestW = L.plateW * 0.44;
    const crestH = L.plateH * 0.56;
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeScalePts(crestW, crestH), 0.026 * S, 0.007 * S, { bevelSegments: 2 }));
    const crestMesh = markNamedPart(makeMesh('dragon_hero_crest_scale', crestGeo, matScale));
    crestMesh.position.set(0, L.plateH * 0.04, L.plateThick * 0.58 + scaleRows * 0.010 * S);
    crestMesh.rotation.set(-0.06, 0, 0);
    plateOffset.add(crestMesh);
    crestGeo.dispose();

    const keelZ = L.plateThick * 0.58 + scaleRows * 0.010 * S + 0.018 * S;
    const keelGeo = makeTaperedTube([
        [0, L.plateH * 0.28, keelZ - 0.008 * S],
        [0, L.plateH * 0.02, keelZ + 0.012 * S],
        [0, -L.plateH * 0.26, keelZ - 0.006 * S]
    ], [0.008 * S, 0.015 * S, 0.006 * S], 10, 6, { profile: 'd_trim' });
    plateOffset.add(markNamedPart(makeMesh('dragon_crest_keel', keelGeo, matRidge)));
    keelGeo.dispose();

    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.62, 0.042 * S, 0.030 * S, 0.010 * S, 2, 2.4, 0.86));
    const browPlate = makeMesh('dragon_upper_brow_trim', browGeo, matRidge);
    browPlate.position.set(0, L.plateH * 0.42, L.plateThick * 0.48 + 0.010 * S);
    plateOffset.add(browPlate);
    browGeo.dispose();

    // Optional forged dragon-claw clasps, ember core gem & asymmetric talon charm
    if (hasForgeClasp) {
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        const bezelZ = keelZ + 0.008 * S;
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCore * 0.72, 0], [L.rCore * 1.42, 0], [L.rCore * 1.32, 0.022 * S], [L.rCore * 0.86, 0.022 * S], [L.rCore * 0.72, 0.008 * S]
        ], 8));
        const bezelMesh = markNamedPart(makeMesh('plate_ember_bezel', bezelGeo, matBrass));
        bezelMesh.rotation.x = Math.PI * 0.5;
        bezelMesh.position.set(0, L.plateH * 0.14, bezelZ - 0.004 * S);
        plateOffset.add(bezelMesh);
        bezelGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', plateOffset, [0, L.plateH * 0.14, bezelZ + 0.016 * S], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
        gemGeo.scale(1.0, 1.18, 0.65);
        corePivot.add(markNamedPart(makeMesh('plate_ember_core_gem', gemGeo, matCore, false)));
        gemGeo.dispose();

        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const clawGeo = makeTaperedTube([
                [sgn * L.plateW * 0.48, L.plateH * 0.34, -0.012 * S],
                [sgn * L.plateW * 0.45, L.plateH * 0.36, 0.022 * S],
                [sgn * L.plateW * 0.32, L.plateH * 0.28, L.plateThick * 0.62 + 0.026 * S]
            ], [L.rClaw * 1.1, L.rClaw, L.rClaw * 0.42], 10, 6);
            plateOffset.add(makeMesh(`plate_claw_clasp_${side}`, clawGeo, matBrass));
            clawGeo.dispose();

            for (const [ri, ry] of [[1, 0.35], [2, 0.04], [3, -0.26]]) {
                const riv = makeMesh(`plate_rim_rivet_${side}_${ri}`, rivetGeo, matBrass);
                riv.position.set(sgn * L.plateW * (0.40 - (ri - 1) * 0.05), L.plateH * ry, L.plateThick * 0.56 + 0.016 * S);
                plateOffset.add(riv);
            }
        }

        const botClawGeo = makeTaperedTube([
            [0, -L.plateH * 0.47, -0.008 * S],
            [0, -L.plateH * 0.45, 0.024 * S],
            [0, -L.plateH * 0.32, L.plateThick * 0.58 + 0.026 * S]
        ], [L.rClaw * 1.15, L.rClaw * 0.95, L.rClaw * 0.45], 10, 6);
        plateOffset.add(makeMesh('plate_claw_clasp_bottom', botClawGeo, matBrass));
        botClawGeo.dispose();

        // Asymmetric hero detail: forged dragon talon charm on right edge + wax forge seal on upper-left
        const talonGeo = makeTaperedTube([
            [L.plateW * 0.47, L.plateH * 0.12, 0.008 * S],
            [L.plateW * 0.53, L.plateH * 0.01, 0.020 * S],
            [L.plateW * 0.49, -L.plateH * 0.10, 0.032 * S]
        ], [0.012 * S, 0.014 * S, 0.003 * S], 10, 6);
        plateOffset.add(markNamedPart(makeMesh('plate_asymmetric_talon_charm', talonGeo, matRidge)));
        talonGeo.dispose();

        const sealGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.024 * S, 0.008 * S], [0.018 * S, 0.012 * S], [0, 0.012 * S]
        ], 12);
        const sealMesh = makeMesh('plate_forge_wax_seal', sealGeo, matScaleAlt);
        sealMesh.rotation.x = Math.PI * 0.5;
        sealMesh.position.set(-L.plateW * 0.33, L.plateH * 0.24, L.plateThick * 0.60 + scaleRows * 0.010 * S);
        plateOffset.add(sealMesh);
        sealGeo.dispose();
        rivetGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.standH + L.plateH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_dragon_scale_plate', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}