// Asset: copper_ingot | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'copper_ingot',
    name: 'Copper Ingot',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_material'],
    sceneTags: ['copper', 'ingot', 'metal', 'bar', 'smelting', 'crafting', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'fresh_cast', options: ['fresh_cast', 'patina_aged', 'molten_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackTier: { type: 'select', group: 'structure', default: 'pyramid_3', options: ['single_bar', 'twin_bars', 'pyramid_3'] },
        hasLeatherStrap: { type: 'boolean', group: 'structure', default: true },
        barLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Smelted Copper Stack', values: { finish: 'fresh_cast', accentColor: '', stackTier: 'pyramid_3', hasLeatherStrap: true, barLength: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Pocket Ingot', values: { finish: 'fresh_cast', accentColor: '', stackTier: 'single_bar', hasLeatherStrap: false, barLength: 0.85, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Master Foundry Bullion', values: { finish: 'fresh_cast', accentColor: '', stackTier: 'pyramid_3', hasLeatherStrap: true, barLength: 1.25, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Forge-Hot Ingot Stack', values: { finish: 'molten_forge', accentColor: '#FF8C24', stackTier: 'pyramid_3', hasLeatherStrap: true, barLength: 1.05, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Verdigris Twin Bars', values: { finish: 'patina_aged', accentColor: '#3ED6B5', stackTier: 'twin_bars', hasLeatherStrap: false, barLength: 1.15, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iron_ore_cluster', 'blacksmith_smelting_tongs', 'gold_bullion_crate', 'alchemical_flux_vial'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['fresh_cast', 'patina_aged', 'molten_forge'], 'fresh_cast');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackTier = pick(options.stackTier, ['single_bar', 'twin_bars', 'pyramid_3'], 'pyramid_3');
    const hasLeatherStrap = options.hasLeatherStrap !== undefined ? Boolean(options.hasLeatherStrap) : true;
    const barLength = clamp(options.barLength, 0.85, 1.25, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, stackTier, hasLeatherStrap, barLength, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        fresh_cast: {
            body: '#D97848', trim: '#9E4D2B', brass: '#D4A24C',
            leather: '#5A3A22', wax: '#B8323A', ember: '#FF9E2C',
            trimRough: 0.36, dayEmissive: 0.08
        },
        patina_aged: {
            body: '#B86D4A', trim: '#4F9A8A', brass: '#BFA054',
            leather: '#4A3321', wax: '#3B7A6C', ember: '#3ED6B5',
            trimRough: 0.72, dayEmissive: 0.14
        },
        molten_forge: {
            body: '#B05630', trim: '#593224', brass: '#E0A84B',
            leather: '#3E2719', wax: '#C93B4B', ember: '#FF7A1A',
            trimRough: 0.42, dayEmissive: 0.48
        }
    };
    const pal = PALETTES[finish] || PALETTES.fresh_cast;
    const emberHex = resolveHex(accentColor, pal.ember);

    const barW = 0.34 * barLength * S;
    const barH = 0.092 * S;
    const barD = 0.152 * S;
    const barGapZ = 0.022 * S;
    const isMulti = stackTier !== 'single_bar';
    const hasTopBar = stackTier === 'pyramid_3';
    const stackTopY = hasTopBar ? barH * 2 - 0.004 * S : barH;
    const zSpan = isMulti ? barD + barGapZ * 0.5 : barD * 0.5;

    const L = strictLayout({
        S, barW, barH, barD, barGapZ, stackTopY, zSpan,
        taper: 0.78,
        troughW: barW * 0.68,
        troughD: barD * 0.62,
        troughH: 0.016 * S,
        troughRecess: 0.009 * S,
        lugW: 0.032 * S,
        lugH: barH * 0.34,
        lugD: barD * 0.44,
        strapThick: 0.007 * S,
        strapW: 0.044 * S,
        rStud: 0.0065 * S,
        rWax: 0.022 * S,
        rGrommet: 0.0075 * S,
        centerY: stackTopY * 0.5
    });

    const matCopper = makeMat('mat_copper_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_copper_trim', 'secondary_trim', {
        color: pal.trim, roughness: pal.trimRough, metalness: 0.48, hdrMetalness: 0.78,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_leather_strap', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matTag = makeMat('mat_assay_parchment', 'wood_natural', {
        color: '#EFE2C6', roughness: 0.86, metalness: 0.0, microKind: 'cloth'
    });
    const matWax = makeMat('mat_foundry_wax', 'organic_skin', {
        color: pal.wax, roughness: 0.42, metalness: 0.04
    });
    const matEmber = makeMat('mat_forge_ember', 'emissive_core', {
        color: emberHex, roughness: 0.22, metalness: 0.30,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.35 : pal.dayEmissive,
        dayEmissive: emberHex, dayEmissiveIntensity: pal.dayEmissive,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matHallmarkDecal = makeCanvasDecal('mat_copper_hallmark', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#5E2A14';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.strokeStyle = '#F2B880';
        ctx.lineWidth = 3;
        ctx.strokeRect(32, 32, w - 64, h - 64);

        ctx.fillStyle = '#5E2A14';
        ctx.font = 'bold 124px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Cu', w * 0.34, h * 0.48, w * 0.44);

        ctx.font = 'bold 48px monospace';
        ctx.fillText('99.9%', w * 0.72, h * 0.36, w * 0.36);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('FOUNDRY', w * 0.72, h * 0.66, w * 0.36);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.45 });

    const matTagDecal = makeCanvasDecal('mat_assay_ticket', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#4A2E16';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GRADE A', w * 0.5, h * 0.32, w * 0.78);
        ctx.font = 'bold 42px Georgia, serif';
        ctx.fillText('LOT #29', w * 0.5, h * 0.58, w * 0.78);
        ctx.fillStyle = '#9E382B';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('VERIFIED', w * 0.5, h * 0.80, w * 0.78);
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.finish] || PALETTES.fresh_cast;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_copper_body) matByName.mat_copper_body.color.set(p.body);
        if (matByName.mat_copper_trim) {
            matByName.mat_copper_trim.color.set(p.trim);
            setBasePbr(matByName.mat_copper_trim, { roughness: p.trimRough });
        }
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_foundry_wax) matByName.mat_foundry_wax.color.set(p.wax);
        if (matByName.mat_forge_ember) {
            matByName.mat_forge_ember.color.set(eHex);
            setDayEmissive(matByName.mat_forge_ember, eHex, p.dayEmissive);
            setNightEmissive(matByName.mat_forge_ember, eHex, 1.35);
        }
    });

    const buildIngotBar = (idx, posXYZ, yawRad) => {
        const barGrp = makeGroup(`ingot_bar_${idx}`);
        barGrp.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
        barGrp.rotation.y = yawRad;

        const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.barW, L.barH, L.barD, 0.014 * S,
            { segments: 2, smoothness: 2.35, taper: L.taper, taperAnchor: 'bottom' }
        ));
        const bodyMesh = makeMesh(`ingot_${idx}_body`, bodyGeo, matCopper);
        barGrp.add(idx === 1 ? markNamedPart(bodyMesh) : bodyMesh);
        bodyGeo.dispose();

        const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.barW * 0.99, 0.012 * S, L.barD * 0.99, 0.004 * S,
            { segments: 1, smoothness: 2.2 }
        ));
        const seamMesh = makeMesh(`ingot_${idx}_mold_seam`, seamGeo, matTrim);
        seamMesh.position.set(0, -L.barH * 0.34, 0);
        barGrp.add(seamMesh);
        seamGeo.dispose();

        const troughGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.troughW, L.troughH, L.troughD, 0.016 * S, L.troughRecess, 0.003 * S,
            { upAxis: '+y' }
        ));
        const troughMesh = makeMesh(`ingot_${idx}_top_trough`, troughGeo, matTrim);
        troughMesh.position.set(0, L.barH * 0.5 + L.troughH * 0.5 - 0.005 * S, 0);
        barGrp.add(troughMesh);
        troughGeo.dispose();

        const padW = L.troughW - 0.036 * S;
        const padD = L.troughD - 0.036 * S;
        const padGeo = makeRoundedBox(padW, 0.008 * S, padD, 0.002 * S, 1, 2.2);
        const padMesh = makeMesh(`ingot_${idx}_stamp_pad`, padGeo, matCopper);
        padMesh.position.set(0, L.barH * 0.5 + 0.001 * S, 0);
        barGrp.add(padMesh);
        padGeo.dispose();

        mountSurfaceDecal(
            `ingot_${idx}_hallmark_decal`, padMesh, matHallmarkDecal,
            [padW * 0.92, padD * 0.88],
            { face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: barGrp }
        );

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lugW, L.lugH, L.lugD, 0.005 * S, 1, 2.3));
        const endBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.barH * 0.52, L.barD * 0.58, 0.004 * S, 1, 2.2));
        for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
            const lug = makeMesh(`ingot_${idx}_lug_${sideTag}`, lugGeo, matCopper);
            lug.position.set(sgn * (L.barW * 0.45 + L.lugW * 0.25), -L.barH * 0.12, 0);
            barGrp.add(lug);

            const boss = makeMesh(`ingot_${idx}_end_boss_${sideTag}`, endBossGeo, matTrim);
            boss.position.set(sgn * (L.barW * 0.43), L.barH * 0.04, 0);
            barGrp.add(boss);
        }
        lugGeo.dispose();
        endBossGeo.dispose();

        const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW * 0.44, L.barH * 0.34, 0.012 * S, 0.003 * S, 1, 2.3));
        for (const [fTag, zSgn] of [['front', 1], ['back', -1]]) {
            const plate = makeMesh(`ingot_${idx}_plate_${fTag}`, sidePlateGeo, matTrim);
            plate.position.set(0, 0.002 * S, zSgn * (L.barD * 0.445));
            plate.rotation.x = zSgn * (-0.16);
            barGrp.add(plate);
        }
        sidePlateGeo.dispose();

        const veinGeo = makeRoundedBox(L.barW * 0.38, 0.006 * S, 0.009 * S, 0.002 * S, 1, 2.2);
        for (const [vTag, zSgn] of [['front', 1], ['back', -1]]) {
            const vein = makeMesh(`ingot_${idx}_ember_vein_${vTag}`, veinGeo, matEmber, false);
            vein.position.set(0, -L.barH * 0.16, zSgn * (L.barD * 0.475));
            barGrp.add(vein);
        }
        veinGeo.dispose();

        const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
        const sxOff = L.troughW * 0.5 - 0.008 * S;
        const szOff = L.troughD * 0.5 - 0.008 * S;
        const syPos = L.barH * 0.5 + L.troughH - 0.005 * S;
        let si = 0;
        for (const sx of [-sxOff, sxOff]) {
            for (const sz of [-szOff, szOff]) {
                si += 1;
                const stud = makeMesh(`ingot_${idx}_corner_stud_${si}`, studGeo, matBrass);
                stud.position.set(sx, syPos, sz);
                barGrp.add(stud);
            }
        }
        studGeo.dispose();

        animGroup.add(barGrp);
        return barGrp;
    };

    const jitterA = (rand() - 0.5) * 0.04;
    const jitterB = (rand() - 0.5) * 0.04;

    if (stackTier === 'single_bar') {
        buildIngotBar(1, [0, L.barH * 0.5, 0], jitterA * 0.4);
    } else {
        const zOff = L.barD * 0.5 + L.barGapZ * 0.5;
        buildIngotBar(1, [0, L.barH * 0.5, zOff], jitterA);
        buildIngotBar(2, [0, L.barH * 0.5, -zOff], jitterB);
        if (hasTopBar) {
            buildIngotBar(3, [0, L.barH * 1.5 - 0.004 * S, 0], (rand() - 0.5) * 0.05);
        }
    }

    if (hasLeatherStrap) {
        const strapGrp = makeGroup('ingot_binding_strap');
        const yBot = 0.003 * S;
        const yTop = L.stackTopY + 0.008 * S;
        const zOut = L.zSpan + 0.004 * S;
        const zTopEdge = hasTopBar ? L.barD * 0.40 : zOut - 0.014 * S;

        const strapPts = hasTopBar ? [
            [0, yBot, zOut - 0.006 * S],
            [0, L.barH * 0.46, zOut],
            [0, L.barH * 0.96, zOut - 0.014 * S],
            [0, L.barH * 1.48, zTopEdge + 0.012 * S],
            [0, yTop, zTopEdge],
            [0, yTop, -zTopEdge],
            [0, L.barH * 1.48, -(zTopEdge + 0.012 * S)],
            [0, L.barH * 0.96, -(zOut - 0.014 * S)],
            [0, L.barH * 0.46, -zOut],
            [0, yBot, -(zOut - 0.006 * S)]
        ] : [
            [0, yBot, zOut - 0.006 * S],
            [0, L.barH * 0.48, zOut],
            [0, yTop, zTopEdge],
            [0, yTop, -zTopEdge],
            [0, L.barH * 0.48, -zOut],
            [0, yBot, -(zOut - 0.006 * S)]
        ];

        const strapGeo = makeTaperedTube(strapPts, L.strapW * 0.5, 24, 6, {
            profile: 'strap', aspect: 0.22, closed: true, normalHint: [1, 0, 0]
        });
        strapGrp.add(markNamedPart(makeMesh('strap_leather_band', strapGeo, matLeather)));
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.strapW * 1.32, 0.016 * S, 0.044 * S, 0.009 * S, 0.012 * S, 0.003 * S,
            { upAxis: '+y' }
        ));
        const buckleMesh = makeMesh('strap_brass_buckle', buckleGeo, matBrass);
        buckleMesh.position.set(0, yTop + 0.005 * S, 0);
        strapGrp.add(markNamedPart(buckleMesh));
        buckleGeo.dispose();

        const pinGeo = makeRoundedBox(0.006 * S, 0.006 * S, 0.032 * S, 0.002 * S, 1, 2.2);
        const pinMesh = makeMesh('strap_buckle_prong', pinGeo, matBrass);
        pinMesh.position.set(0, yTop + 0.009 * S, 0);
        strapGrp.add(pinMesh);
        pinGeo.dispose();

        const keeperGeo = makeRoundedBox(L.strapW * 1.24, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.2);
        const keeperMesh = makeMesh('strap_leather_keeper', keeperGeo, matLeather);
        keeperMesh.position.set(0, yTop + 0.003 * S, 0.034 * S);
        strapGrp.add(keeperMesh);
        keeperGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (const [ri, rx, rz] of [
            [1, -L.strapW * 0.34, 0.052 * S],
            [2, L.strapW * 0.34, 0.052 * S],
            [3, -L.strapW * 0.34, -0.052 * S],
            [4, L.strapW * 0.34, -0.052 * S]
        ]) {
            const riv = makeMesh(`strap_brass_rivet_${ri}`, rivetGeo, matBrass);
            riv.position.set(rx, yTop + 0.006 * S, rz);
            strapGrp.add(riv);
        }
        rivetGeo.dispose();

        const tagW = 0.068 * S;
        const tagH = 0.062 * S;
        const tagZ = zOut + 0.010 * S;
        const tagY = L.barH * 0.50;
        const tagGeo = makeRoundedBox(tagW, tagH, 0.007 * S, 0.0025 * S, 1, 2.3);
        const tagMesh = makeMesh('strap_assay_tag', tagGeo, matTag);
        tagMesh.position.set(0.054 * S, tagY, tagZ);
        tagMesh.rotation.z = -0.14;
        tagMesh.rotation.x = -0.10;
        strapGrp.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal(
            'strap_assay_ticket_decal', tagMesh, matTagDecal,
            [tagW * 0.88, tagH * 0.86],
            { face: '+z', surfaceOffset: 0.004, conformToSurface: 'auto', parent: strapGrp }
        );

        const gromGeo = makeLatheProfile([
            [L.rGrommet * 0.45, 0], [L.rGrommet, 0], [L.rGrommet, 0.009 * S], [L.rGrommet * 0.45, 0.009 * S]
        ], 10);
        const gromMesh = makeMesh('strap_tag_grommet', gromGeo, matBrass);
        gromMesh.position.set(0.050 * S, tagY + tagH * 0.34, tagZ + 0.002 * S);
        gromMesh.rotation.x = Math.PI * 0.5;
        strapGrp.add(gromMesh);
        gromGeo.dispose();

        const waxGeo = makeLatheProfile([
            [0, 0], [L.rWax, 0], [L.rWax * 1.06, 0.006 * S],
            [L.rWax * 0.82, 0.012 * S], [0, 0.010 * S]
        ], 14);
        const waxMesh = makeMesh('strap_foundry_wax_seal', waxGeo, matWax);
        waxMesh.position.set(-0.002 * S, tagY + 0.004 * S, zOut + 0.003 * S);
        waxMesh.rotation.x = Math.PI * 0.5 - 0.12;
        strapGrp.add(waxMesh);
        waxGeo.dispose();

        animGroup.add(strapGrp);
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_copper_ingot_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}