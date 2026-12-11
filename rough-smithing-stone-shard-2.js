// Asset: rough_smithing_stone_shard | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Faceted raw smithing stone spire with embedded metallic ore veins, forge-ember core, and optional iron binding.

export const meta = {
    id: 'rough_smithing_stone_shard',
    name: 'Rough Smithing Stone Shard',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_upgrade_material'],
    sceneTags: ['smithing_stone', 'ore', 'shard', 'crafting', 'loot', 'pickup', 'fantasy', 'blacksmith', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        stoneTier: { type: 'select', group: 'style', default: 'forged_amber', options: ['raw_iron', 'forged_amber', 'somber_arcane'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shardHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.32, max: 0.58, step: 0.04 },
        clusterCount: { type: 'integer', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasForgeBinding: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Forged Amber Shard',
            values: { stoneTier: 'forged_amber', accentColor: '', shardHeight: 0.44, clusterCount: 3, hasForgeBinding: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Raw Iron Fragment',
            values: { stoneTier: 'raw_iron', accentColor: '', shardHeight: 0.32, clusterCount: 1, hasForgeBinding: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Somber Monolith',
            values: { stoneTier: 'somber_arcane', accentColor: '', shardHeight: 0.58, clusterCount: 4, hasForgeBinding: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Ember-Lit Night Shard',
            values: { stoneTier: 'forged_amber', accentColor: '#FF9E2C', shardHeight: 0.48, clusterCount: 3, hasForgeBinding: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Unbound Arcane Cluster',
            values: { stoneTier: 'somber_arcane', accentColor: '#00E5FF', shardHeight: 0.40, clusterCount: 4, hasForgeBinding: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['dwarven_forging_hammer', 'smelted_ingot_stack', 'blacksmith_quench_trough', 'ancient_somber_smithing_stone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube, makeStrutBetween, wrapRibbonOnSurface,
        makeFaceted, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, markNamedPart,
        registerStyleUpdater, registerMaterialEffect,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const stoneTier = pick(options.stoneTier, ['raw_iron', 'forged_amber', 'somber_arcane'], 'forged_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shardHeight = clamp(options.shardHeight, 0.32, 0.58, 0.44);
    const clusterCount = clampInt(options.clusterCount, 1, 4, 3);
    const hasForgeBinding = options.hasForgeBinding !== undefined ? Boolean(options.hasForgeBinding) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ stoneTier, accentColor, shardHeight, clusterCount, hasForgeBinding, nightMode, scale: S });

    const rarityMap = { raw_iron: 'uncommon', forged_amber: 'rare', somber_arcane: 'epic' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: rarityMap[stoneTier] || 'rare'
    });

    const PALETTES = {
        raw_iron: { stone: '#6E7682', stoneDark: '#484F59', ore: '#B8C4D0', iron: '#3A414A', leather: '#5A3A22', ember: '#FFB347' },
        forged_amber: { stone: '#686E78', stoneDark: '#424752', ore: '#D4A24C', iron: '#3A414A', leather: '#633B22', ember: '#FF8C24' },
        somber_arcane: { stone: '#4F5566', stoneDark: '#313644', ore: '#9DB8D4', iron: '#2F3642', leather: '#47314A', ember: '#00E5FF' }
    };
    const pal = PALETTES[stoneTier] || PALETTES.forged_amber;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        spireH: shardHeight * S,
        baseH: 0.095 * S,
        rBase: 0.145 * S,
        rWaist: 0.106 * S,
        rShoulder: 0.088 * S,
        rTip: 0.018 * S,
        bandY: shardHeight * S * 0.30,
        coreY: shardHeight * S * 0.56,
        rCore: 0.042 * S,
        rRivet: 0.0085 * S,
        clusterCount,
        hasForgeBinding
    });

    const matStone = makeMat('mat_stone_primary', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.91, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle'
    });
    const matOre = makeMat('mat_ore_metal', 'metal_hardware', {
        color: pal.ore, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_iron_band', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matEmber = makeMat('mat_ember_core', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.12,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.38,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    registerMaterialEffect(matEmber, { pulseHz: 0.8, pulseAmpRange: [0.80, 1.22] });

    const matTagDecal = makeCanvasDecal('mat_smith_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#323842';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.ore;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.44);
        ctx.lineTo(w * 0.74, h * 0.44);
        ctx.lineTo(w * 0.66, h * 0.56);
        ctx.lineTo(w * 0.58, h * 0.68);
        ctx.lineTo(w * 0.42, h * 0.68);
        ctx.lineTo(w * 0.34, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.19)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('I', w * 0.5, h * 0.30, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        roughness: 0.36, metalness: 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.16,
        nightEmissive: emberHex, nightEmissiveIntensity: 0.90,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.stoneTier] || PALETTES.forged_amber;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_stone_primary) matByName.mat_stone_primary.color.set(p.stone);
        if (matByName.mat_stone_dark) matByName.mat_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_ore_metal) matByName.mat_ore_metal.color.set(p.ore);
        if (matByName.mat_iron_band) matByName.mat_iron_band.color.set(p.iron);
        if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(g);
            setDayEmissive(matByName.mat_ember_core, g, 0.38);
            setNightEmissive(matByName.mat_ember_core, g, 1.45);
        }
        if (matByName.mat_smith_tag_decal) {
            setDayEmissive(matByName.mat_smith_tag_decal, g, 0.16);
            setNightEmissive(matByName.mat_smith_tag_decal, g, 0.90);
        }
    });

    const evalSpireR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.spireH));
        if (u < 0.25) return L.rBase * 0.84 + (L.rWaist - L.rBase * 0.84) * (u / 0.25);
        if (u < 0.72) return L.rWaist + (L.rShoulder - L.rWaist) * ((u - 0.25) / 0.47);
        return L.rShoulder + (L.rTip - L.rShoulder) * ((u - 0.72) / 0.28);
    };

    // 1. Primary Fractured Stone Base & Monolith Spire
    const baseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rBase * 0.94, 0], [L.rBase, L.baseH * 0.38],
        [L.rBase * 0.86, L.baseH * 0.82], [L.rWaist * 0.96, L.baseH], [0, L.baseH]
    ], 7, [1.06, 1.0, 0.94])), 0.16);
    const baseMesh = markNamedPart(makeMesh('stone_base_matrix', baseGeo, matStoneDark));
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.baseH * 0.35],
        [L.rBase * 0.80, L.baseH * 0.35],
        [L.rWaist, L.spireH * 0.28],
        [L.rWaist * 1.05, L.spireH * 0.48],
        [L.rShoulder, L.spireH * 0.74],
        [L.rShoulder * 0.56, L.spireH * 0.90],
        [L.rTip, L.spireH * 0.985],
        [0, L.spireH]
    ], 7, [1.02, 1.0, 0.90])), 0.22);
    const spireMesh = markNamedPart(makeMesh('stone_primary_spire', spireGeo, matStone));
    spireMesh.rotation.set(0.035, 0.22, -0.055);
    animGroup.add(spireMesh);
    spireGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rShoulder * 0.58, 0], [L.rShoulder * 0.44, 0.065 * S], [0, 0.105 * S]
    ], 5, [1.05, 1.0, 0.86])), 0.24);
    const crownMesh = makeMesh('stone_crown_cleave', crownGeo, matStone);
    crownMesh.position.set(0.018 * S, L.spireH * 0.72, 0.012 * S);
    crownMesh.rotation.set(0.14, 0.65, -0.22);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const backButtressGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rBase * 0.54, 0], [L.rBase * 0.46, L.spireH * 0.32],
        [L.rBase * 0.24, L.spireH * 0.52], [0, L.spireH * 0.58]
    ], 6, [1.12, 1.0, 0.88])), 0.18);
    const backButtress = markNamedPart(makeMesh('stone_back_buttress', backButtressGeo, matStoneDark));
    backButtress.position.set(-0.022 * S, 0.004 * S, -L.rWaist * 0.62);
    backButtress.rotation.set(-0.14, -0.35, 0.06);
    animGroup.add(backButtress);
    backButtressGeo.dispose();

    // 2. Secondary Fractured Daughter Shards (driven by clusterCount)
    const daughterDefs = [
        { px: 0.078, pz: 0.044, h: 0.54, r: 0.056, rx: 0.16, ry: 0.45, rz: -0.26, mat: matStone },
        { px: -0.082, pz: 0.036, h: 0.46, r: 0.052, rx: 0.14, ry: -0.60, rz: 0.28, mat: matStoneDark },
        { px: 0.058, pz: -0.068, h: 0.42, r: 0.048, rx: -0.22, ry: 1.15, rz: -0.18, mat: matStone },
        { px: -0.064, pz: -0.060, h: 0.36, r: 0.044, rx: -0.20, ry: -1.35, rz: 0.22, mat: matStoneDark }
    ];
    for (let i = 0; i < L.clusterCount; i++) {
        const d = daughterDefs[i];
        const shH = L.spireH * d.h;
        const shR = d.r * S;
        const shGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [shR * 0.95, 0], [shR, shH * 0.38], [shR * 0.62, shH * 0.78], [0, shH]
        ], 5, [1.0, 1.0, 0.86])), 0.20);
        const shMesh = markNamedPart(makeMesh(`stone_daughter_shard_${i + 1}`, shGeo, d.mat));
        shMesh.position.set(d.px * S, 0.008 * S, d.pz * S);
        shMesh.rotation.set(d.rx, d.ry, d.rz);
        animGroup.add(shMesh);
        shGeo.dispose();
    }

    // 3. Grounded Basal Rubble Flakes (zero floating, embedded at y = 0)
    const chipDefs = [
        [0.125, 0.068, 0.036, 0.024, 0.35],
        [-0.118, 0.072, 0.032, 0.020, -0.55],
        [0.015, -0.126, 0.040, 0.026, 0.95]
    ];
    for (let i = 0; i < chipDefs.length; i++) {
        const [cx, cz, cr, ch, rotY] = chipDefs[i];
        const chipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [cr * S, 0], [cr * 0.78 * S, ch * 0.75 * S], [0, ch * S]
        ], 5, [1.18, 1.0, 0.84])), 0.14);
        const chip = makeMesh(`stone_rubble_chip_${i + 1}`, chipGeo, i % 2 === 0 ? matStone : matStoneDark);
        chip.position.set(cx * S, 0, cz * S);
        chip.rotation.y = rotY + (rand() - 0.5) * 0.14;
        animGroup.add(chip);
        chipGeo.dispose();
    }

    // 4. Metallic Forging Ore Veins & Protruding Ore Nuggets (Front, Side, Back)
    const veinSpecs = [
        { name: 'ore_vein_front', ang: 0.26, y0: 0.16, y1: 0.76, twist: 0.34, r: 0.011 },
        { name: 'ore_vein_back', ang: Math.PI - 0.32, y0: 0.18, y1: 0.72, twist: -0.38, r: 0.010 },
        { name: 'ore_vein_side', ang: -Math.PI * 0.52, y0: 0.22, y1: 0.68, twist: 0.28, r: 0.0095 }
    ];
    for (const v of veinSpecs) {
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const y = L.spireH * (v.y0 + (v.y1 - v.y0) * t);
            const a = v.ang + v.twist * t;
            const r = evalSpireR(y) * 0.95;
            pts.push([Math.sin(a) * r, y, Math.cos(a) * r]);
        }
        const vGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(pts, [v.r * 0.7 * S, v.r * 1.15 * S, v.r * 0.45 * S], 10, 5, { profile: 'd_trim' })), 0.16);
        animGroup.add(makeMesh(v.name, vGeo, matOre));
        vGeo.dispose();
    }

    const nuggetDefs = [
        [0.068, 0.44, 0.058, 0.022],
        [-0.062, 0.62, 0.042, 0.018],
        [-0.048, 0.40, -0.068, 0.021]
    ];
    for (let i = 0; i < nuggetDefs.length; i++) {
        const [nx, nyFrac, nz, nr] = nuggetDefs[i];
        const nugGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(nr * S, {
            wSeg: 6, hSeg: 5, amp: 0.22, freq: 2.4, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: 31 + i * 17
        })), 0.22);
        const nug = makeMesh(`ore_nugget_${i + 1}`, nugGeo, matOre);
        nug.position.set(nx * S, L.spireH * nyFrac, nz * S);
        nug.rotation.set(0.3 * i, 0.8 * i, -0.2 * i);
        animGroup.add(nug);
        nugGeo.dispose();
    }

    // 5. Embedded Forged Chisel Wedge (Blacksmith Storytelling Detail)
    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.014 * S, 0.003 * S, 2, 2.3, 0.72), 0.18);
    const wedgeMesh = markNamedPart(makeMesh('smith_chisel_wedge', wedgeGeo, matIron));
    wedgeMesh.position.set(-0.058 * S, L.spireH * 0.70, 0.034 * S);
    wedgeMesh.rotation.set(0.28, -0.45, 0.62);
    animGroup.add(wedgeMesh);
    wedgeGeo.dispose();

    // 6. Forge-Ember Energy Core (`core_pivot`, localized <= 10% accent)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-20, 20] }
    });
    const coreOffset = makeOffsetGroup(corePivot, 'core_ember_offset', { rot: [0.12, 0.28, -0.10] });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.35],
        [L.rCore * 0.92, -L.rCore * 0.22],
        [L.rCore * 0.78, L.rCore * 0.52],
        [0, L.rCore * 1.55]
    ], 5, [1.0, 1.0, 0.92])), 0.26);
    const coreMesh = markNamedPart(makeMesh('core_ember_crystal', coreGeo, matEmber, false));
    coreMesh.position.set(0.012 * S, 0, L.rShoulder * 0.84);
    coreOffset.add(coreMesh);
    coreGeo.dispose();

    const coreBackGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 0.95], [L.rCore * 0.56, 0], [0, L.rCore * 1.05]
    ], 5)), 0.22);
    const coreBackMesh = makeMesh('core_ember_shard_back', coreBackGeo, matEmber, false);
    coreBackMesh.position.set(-0.014 * S, -0.025 * S, -L.rShoulder * 0.80);
    coreBackMesh.rotation.set(-0.22, 0.4, 0.18);
    coreOffset.add(coreBackMesh);
    coreBackGeo.dispose();

    // 7. Optional Forged Iron Collar, Leather Wrap, Rivets & Stamped Medallion Tag
    if (L.hasForgeBinding) {
        const bandH = 0.038 * S;
        const rCollar = evalSpireR(L.bandY) + 0.014 * S;

        const leatherWrapGeo = wrapRibbonOnSurface(
            (y) => evalSpireR(y) + 0.008 * S,
            L.bandY - bandH * 0.82,
            L.bandY + bandH * 0.82,
            { turns: 1.65, samples: 28, thickness: 0.008 * S, width: 0.024 * S, embed: 0.003 * S, startDeg: 20, profile: 'strap' }
        );
        animGroup.add(markNamedPart(makeMesh('forge_leather_wrap', leatherWrapGeo, matLeather)));
        leatherWrapGeo.dispose();

        const ironBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rCollar - 0.012 * S, L.bandY - bandH * 0.5],
            [rCollar + 0.006 * S, L.bandY - bandH * 0.42],
            [rCollar + 0.006 * S, L.bandY + bandH * 0.42],
            [rCollar - 0.012 * S, L.bandY + bandH * 0.5]
        ], 10, [1.04, 1.0, 0.96]), 0.18);
        animGroup.add(markNamedPart(makeMesh('forge_iron_collar', ironBandGeo, matIron)));
        ironBandGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const riv = makeMesh(`forge_collar_rivet_${i + 1}`, rivetGeo, matOre);
            riv.position.set(Math.sin(ang) * (rCollar + 0.006 * S) * 1.04, L.bandY, Math.cos(ang) * (rCollar + 0.006 * S) * 0.96);
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        const claspZ = rCollar * 0.96 + 0.012 * S;
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.056 * S, 0.018 * S, 0.005 * S, 2, 2.4), 0.18);
        const claspMesh = markNamedPart(makeMesh('forge_front_clasp', claspGeo, matIron));
        claspMesh.position.set(0, L.bandY, claspZ);
        animGroup.add(claspMesh);
        claspGeo.dispose();

        const medalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.007 * S], [0.026 * S, -0.007 * S], [0.028 * S, 0], [0.024 * S, 0.007 * S], [0, 0.007 * S]
        ], 14), 0.16);
        const medalMesh = markNamedPart(makeMesh('forge_grade_medallion', medalGeo, matOre));
        medalMesh.position.set(0, L.bandY, claspZ + 0.010 * S);
        medalMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(medalMesh);
        medalGeo.dispose();

        mountSurfaceDecal('forge_grade_rune_decal', medalMesh, matTagDecal, [0.044 * S, 0.044 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        makeStrutBetween('forge_clasp_pin_l', [-0.024 * S, L.bandY, claspZ - 0.014 * S], [-0.024 * S, L.bandY, claspZ + 0.006 * S], 0.005 * S, matOre, { embed: 0.004 * S, parent: animGroup });
        makeStrutBetween('forge_clasp_pin_r', [0.024 * S, L.bandY, claspZ - 0.014 * S], [0.024 * S, L.bandY, claspZ + 0.006 * S], 0.005 * S, matOre, { embed: 0.004 * S, parent: animGroup });
    }

    // 8. Hardware Interface Sockets & Physics Collider
    addSocket('pickup_center', animGroup, [0, L.spireH * 0.46, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_smithing_stone_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}