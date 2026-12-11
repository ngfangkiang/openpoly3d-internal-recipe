// Asset: modular_ruin_stairs_broken | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked, static_diorama)
// Features: 6-step ruined stone stairs, 3 damage states, rear vaulted alcove, moss/vines, iron brazier & carved rune decal

export const meta = {
    id: 'modular_ruin_stairs_broken',
    name: 'Modular Ruin Stairs Broken',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'traversable_stairs', 'ruin_cover'],
    sceneTags: ['dungeon', 'ruin', 'stairs', 'broken', 'modular', 'fantasy', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_ruin', options: ['mossy_ruin', 'crypt_slate', 'desert_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        damageLevel: { type: 'select', group: 'structure', default: 'collapsed_mid', options: ['cracked', 'collapsed_mid', 'shattered_top'] },
        hasRuinBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Collapsed Mossy Stairs', values: { colorway: 'mossy_ruin', accentColor: '', stairHeight: 1.6, damageLevel: 'collapsed_mid', hasRuinBrazier: true, nightMode: false } },
        compact_min: { label: 'Low Cracked Crypt Steps', values: { colorway: 'crypt_slate', accentColor: '', stairHeight: 1.2, damageLevel: 'cracked', hasRuinBrazier: false, nightMode: false } },
        grand_max: { label: 'Tall Sandstone Ruin', values: { colorway: 'desert_sandstone', accentColor: '', stairHeight: 2.0, damageLevel: 'collapsed_mid', hasRuinBrazier: true, nightMode: false } },
        night_or_state: { label: 'Arcane Night Shattered', values: { colorway: 'crypt_slate', accentColor: '#00E5FF', stairHeight: 1.6, damageLevel: 'shattered_top', hasRuinBrazier: true, nightMode: true } },
        alt_silhouette: { label: 'Shattered Overgrown', values: { colorway: 'mossy_ruin', accentColor: '#FF9E2C', stairHeight: 1.8, damageLevel: 'shattered_top', hasRuinBrazier: false, nightMode: false } }
    },
    relatedAssets: ['modular_ruin_wall_breached', 'modular_ruin_archway_broken', 'modular_ruin_floor_cracked', 'dungeon_stone_brazier_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_ruin', 'crypt_slate', 'desert_sandstone'], 'mossy_ruin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 1.2, 2.0, 1.6);
    const damageLevel = pick(options.damageLevel, ['cracked', 'collapsed_mid', 'shattered_top'], 'collapsed_mid');
    const hasRuinBrazier = options.hasRuinBrazier !== undefined ? Boolean(options.hasRuinBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, damageLevel, hasRuinBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_ruin: { stone: '#68736A', trim: '#4D574F', darkStone: '#3B423D', moss: '#4C7E44', wood: '#6A492E', iron: '#343A42', ember: '#FF9E2C' },
        crypt_slate: { stone: '#68717E', trim: '#4A515E', darkStone: '#363C47', moss: '#3F6358', wood: '#573B26', iron: '#2E343D', ember: '#00E5FF' },
        desert_sandstone: { stone: '#C4A87E', trim: '#967C58', darkStone: '#6E5A3E', moss: '#7B824A', wood: '#7A5434', iron: '#3E3B38', ember: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_ruin;
    const emberHex = resolveHex(accentColor, pal.ember);

    const stepCount = 6;
    const baseH = 0.10;
    const cheekW = 0.24;
    const wallMaxH = stairHeight + 0.36;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        stairH: stairHeight,
        wallMaxH,
        baseH,
        cheekW,
        innerW: 2.0 - cheekW * 2,
        stepCount,
        stepRise: (stairHeight - baseH) / stepCount,
        stepRun: 1.92 / stepCount,
        cheekX: 1.0 - cheekW * 0.5,
        smooth: roleProfile.smoothness || 2.4
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.wallMaxH]
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallMaxH]
    });
    const matDarkStone = makeMat('mat_ruin_dark', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.91, metalness: 0.02, aoYRange: [0, L.wallMaxH]
    });
    const matMoss = makeMat('mat_ruin_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_ruin_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02
    });
    const matIron = makeMat('mat_ruin_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEmber = makeMat('mat_ruin_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.06,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('mat_ruin_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = emberHex;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const r1 = w * 0.14;
            const r2 = w * 0.39;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
            ctx.stroke();
        }
        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - w * 0.14);
        ctx.lineTo(cx + w * 0.12, cy + w * 0.08);
        ctx.lineTo(cx - w * 0.12, cy + w * 0.08);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.08,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.15 : 0.15,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.15,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_ruin;
        const e = rHex(applied.accentColor, p.ember);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_dark) matByName.mat_ruin_dark.color.set(p.darkStone);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_wood) matByName.mat_ruin_wood.color.set(p.wood);
        if (matByName.mat_ruin_iron) matByName.mat_ruin_iron.color.set(p.iron);
        if (matByName.mat_ruin_ember) {
            matByName.mat_ruin_ember.color.set(e);
            setDayEmissive(matByName.mat_ruin_ember, e, 0.32);
            setNightEmissive(matByName.mat_ruin_ember, e, 1.65);
        }
        if (matByName.mat_ruin_rune_decal) {
            setDayEmissive(matByName.mat_ruin_rune_decal, e, 0.15);
            setNightEmissive(matByName.mat_ruin_rune_decal, e, 1.15);
        }
    });

    // 1. Primary 2.000m Grid-Locked Foundation Plinth
    const foundationGeo = makeRoundedBox(L.tileW, L.baseH, L.tileD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const foundation = markNamedPart(makeMesh('stair_foundation_slab', foundationGeo, matTrim));
    foundation.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(foundation);
    foundationGeo.dispose();

    // 2. Stepped Modular Cheek Walls (flush at x = ±1.000m via flatAxes: ['x'], non-overlapping Z segments)
    const cheekSpecs = [
        { tag: 'front', z0: 0.36, z1: 1.00, hL: L.baseH + L.stairH * 0.34, hR: L.baseH + L.stairH * 0.32 },
        { tag: 'mid', z0: -0.34, z1: 0.36, hL: L.baseH + L.stairH * 0.72, hR: damageLevel === 'cracked' ? L.baseH + L.stairH * 0.68 : L.baseH + L.stairH * 0.44 },
        { tag: 'rear', z0: -1.00, z1: -0.34, hL: L.wallMaxH, hR: damageLevel === 'shattered_top' ? L.baseH + L.stairH * 0.52 : L.wallMaxH - 0.14 }
    ];

    let frontLeftTopY = L.baseH + L.stairH * 0.34;
    for (const seg of cheekSpecs) {
        const segD = seg.z1 - seg.z0;
        const zMid = (seg.z0 + seg.z1) * 0.5;
        for (const sgn of [1, -1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const topY = sgn > 0 ? seg.hL : seg.hR;
            const bodyH = Math.max(0.24, topY - L.baseH);
            const wallGeo = makeRoundedBox(L.cheekW, bodyH, segD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
            const wallMesh = markNamedPart(makeMesh(`cheek_${seg.tag}_${side}`, wallGeo, matStone));
            wallMesh.position.set(sgn * L.cheekX, L.baseH + bodyH * 0.5, zMid);
            animGroup.add(wallMesh);
            wallGeo.dispose();

            const isBrokenTop = (sgn < 0 && seg.tag === 'mid' && damageLevel !== 'cracked') ||
                (sgn < 0 && seg.tag === 'rear' && damageLevel === 'shattered_top');
            if (!isBrokenTop) {
                const capH = 0.068;
                const capW = L.cheekW - 0.016;
                const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capW, capH, segD - 0.014, 0.012, 1, L.smooth));
                const capMesh = makeMesh(`cheek_coping_${seg.tag}_${side}`, capGeo, matTrim);
                capMesh.position.set(sgn * (L.cheekX - 0.004), topY + capH * 0.5, zMid);
                animGroup.add(capMesh);
                capGeo.dispose();
                if (sgn > 0 && seg.tag === 'front') frontLeftTopY = topY + capH;
            } else {
                const jagGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
                    [[-segD * 0.44, 0], [segD * 0.42, 0], [segD * 0.24, 0.13], [-0.04, 0.06], [-segD * 0.28, 0.16]],
                    L.cheekW - 0.03, 0.008, { axis: 'x', cornerRadius: 0.006 }
                )));
                const jagMesh = makeMesh(`cheek_fracture_${seg.tag}_${side}`, jagGeo, matDarkStone);
                jagMesh.position.set(sgn * (L.cheekX - 0.008), topY - 0.015, zMid);
                animGroup.add(jagMesh);
                jagGeo.dispose();
            }
        }
    }

    // 3. Rear Vaulted Undercroft (Back-3/4 Architectural Detail)
    const underH = Math.max(0.55, L.stairH - L.baseH - L.stepRise * 0.5);
    const underD = 0.52;
    const rearWallGeo = makeRoundedBox(L.innerW + 0.03, underH, underD, 0.012, 1, L.smooth);
    const rearWall = markNamedPart(makeMesh('rear_undercroft_core', rearWallGeo, matDarkStone));
    rearWall.position.set(0, L.baseH + underH * 0.5, -1.0 + underD * 0.5 + 0.02);
    animGroup.add(rearWall);
    rearWallGeo.dispose();

    const alcoveW = Math.min(0.96, L.innerW * 0.64);
    const alcoveH = Math.max(0.42, underH * 0.72);
    const alcoveGeo = makeRecessedPanel(alcoveW, alcoveH, 0.18, 0.07, 0.13, 0.010, { face: '-z' });
    const rearAlcove = markNamedPart(makeMesh('rear_vault_alcove', alcoveGeo, matTrim));
    rearAlcove.position.set(0, L.baseH + alcoveH * 0.5 + 0.02, -0.92);
    animGroup.add(rearAlcove);
    alcoveGeo.dispose();

    const keyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.10, 0.10], [0.10, 0.10], [0.068, -0.10], [-0.068, -0.10]],
        0.10, 0.010, { axis: 'z', cornerRadius: 0.008 }
    ));
    const rearKeystone = markNamedPart(makeMesh('rear_arch_keystone', keyGeo, matStone));
    rearKeystone.position.set(0, L.baseH + alcoveH + 0.03, -0.96);
    animGroup.add(rearKeystone);
    keyGeo.dispose();

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttGeo = makeRoundedBox(0.14, underH * 0.88, 0.12, 0.012, 1, L.smooth);
        const butt = makeMesh(`rear_buttress_${tag}`, buttGeo, matTrim);
        butt.position.set(sgn * (alcoveW * 0.5 + 0.10), L.baseH + underH * 0.44, -0.93);
        animGroup.add(butt);
        buttGeo.dispose();
    }

    // 4. Stepped Stone Staircase with Procedural Ruin Fractures & Collapse Gaps
    const treadThick = Math.min(0.085, L.stepRise * 0.36);
    let topLandingHost = null;
    let firstStepHost = null;

    for (let i = 0; i < L.stepCount; i++) {
        const idx = i + 1;
        const stepTopY = L.baseH + (i + 1) * L.stepRise;
        const riserBotY = L.baseH + i * L.stepRise;
        const zFront = 0.96 - i * L.stepRun;
        const zRear = zFront - L.stepRun;
        const zCenter = (zFront + zRear) * 0.5;
        const riserH = Math.max(0.06, L.stepRise - treadThick);

        const isMidCollapsed = damageLevel === 'collapsed_mid' && (idx === 3 || idx === 4);
        const isTopShattered = damageLevel === 'shattered_top' && (idx === 4 || idx === 5);
        const isCrackedSplit = (damageLevel === 'cracked' && (idx === 3 || idx === 5)) ||
            (damageLevel === 'shattered_top' && idx === 6);

        if (isMidCollapsed || isTopShattered) {
            // Left intact stub + right short jagged stub leaving a dramatic chasm
            const stubLW = idx % 2 === 0 ? 0.52 : 0.62;
            const stubRW = idx % 2 === 0 ? 0.30 : 0.24;
            const stubLGeo = bakeConvexEdgeHighlight(makeRoundedBox(stubLW, treadThick, L.stepRun + 0.018, 0.012, 1, L.smooth));
            const stubL = markNamedPart(makeMesh(`step_stub_l_${idx}`, stubLGeo, matStone));
            stubL.position.set(L.innerW * 0.5 - stubLW * 0.5 + 0.018, stepTopY - treadThick * 0.5, zCenter);
            stubL.rotation.set((rand() - 0.5) * 0.04, 0, -0.025 - rand() * 0.03);
            animGroup.add(stubL);
            stubLGeo.dispose();

            const stubRGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(stubRW, treadThick * 0.92, L.stepRun - 0.02, 0.010, 1, 2.2)));
            const stubR = makeMesh(`step_stub_r_${idx}`, stubRGeo, matTrim);
            stubR.position.set(-L.innerW * 0.5 + stubRW * 0.5 - 0.018, stepTopY - treadThick * 0.55, zCenter);
            stubR.rotation.set(0.03, (rand() - 0.5) * 0.06, 0.045);
            animGroup.add(stubR);
            stubRGeo.dispose();

            // Exposed dark sub-riser support ledge under left stub
            const subH = stepTopY - treadThick - L.baseH;
            if (subH > 0.08) {
                const subGeo = makeRoundedBox(stubLW - 0.04, subH, L.stepRun - 0.02, 0.010, 1, L.smooth);
                const subMesh = makeMesh(`step_sub_l_${idx}`, subGeo, matDarkStone);
                subMesh.position.set(L.innerW * 0.5 - stubLW * 0.5 + 0.02, L.baseH + subH * 0.5, zCenter);
                animGroup.add(subMesh);
                subGeo.dispose();
            }
        } else if (isCrackedSplit) {
            const leftW = L.innerW * 0.52;
            const rightW = L.innerW * 0.44;
            const rGeo = makeRoundedBox(L.innerW + 0.02, riserH, L.stepRun - 0.02, 0.008, 1, L.smooth);
            const riser = makeMesh(`step_riser_${idx}`, rGeo, matDarkStone);
            riser.position.set(0, riserBotY + riserH * 0.5, zCenter - 0.01);
            animGroup.add(riser);
            rGeo.dispose();

            const tLGeo = bakeConvexEdgeHighlight(makeRoundedBox(leftW, treadThick, L.stepRun + 0.02, 0.012, 1, L.smooth));
            const tL = markNamedPart(makeMesh(`step_tread_l_${idx}`, tLGeo, matStone));
            tL.position.set(L.innerW * 0.5 - leftW * 0.5 + 0.016, stepTopY - treadThick * 0.5, zCenter);
            tL.rotation.set((rand() - 0.5) * 0.025, 0.012, -0.018);
            animGroup.add(tL);
            tLGeo.dispose();
            if (idx === L.stepCount) topLandingHost = tL;

            const tRGeo = bakeConvexEdgeHighlight(makeRoundedBox(rightW, treadThick, L.stepRun + 0.015, 0.012, 1, L.smooth));
            const tR = makeMesh(`step_tread_r_${idx}`, tRGeo, matTrim);
            tR.position.set(-L.innerW * 0.5 + rightW * 0.5 - 0.016, stepTopY - treadThick * 0.5 - 0.008, zCenter);
            tR.rotation.set(0.02, -0.015, 0.024);
            animGroup.add(tR);
            tRGeo.dispose();
        } else {
            const subH = idx <= 2 ? stepTopY - treadThick - L.baseH : riserH;
            const subY = idx <= 2 ? L.baseH + subH * 0.5 : riserBotY + riserH * 0.5;
            const rGeo = makeRoundedBox(L.innerW + 0.02, Math.max(0.05, subH), L.stepRun - 0.015, 0.008, 1, L.smooth);
            const riser = makeMesh(`step_riser_${idx}`, rGeo, matDarkStone);
            riser.position.set(0, subY, zCenter - 0.008);
            animGroup.add(riser);
            rGeo.dispose();

            const tGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.032, treadThick, L.stepRun + 0.022, 0.012, 1, L.smooth));
            const tread = markNamedPart(makeMesh(`step_tread_${idx}`, tGeo, matStone));
            tread.position.set(0, stepTopY - treadThick * 0.5, zCenter);
            tread.rotation.set((rand() - 0.5) * 0.018, 0, (rand() - 0.5) * 0.016);
            animGroup.add(tread);
            tGeo.dispose();
            if (idx === 1) firstStepHost = tread;
            if (idx === L.stepCount) topLandingHost = tread;
        }
    }

    // 5. Exposed Ruin Timber Beams / Iron Rebar & Fallen Rubble Chunks
    if (damageLevel === 'collapsed_mid') {
        const beam1 = makeStrutBetween('ruin_timber_beam_1', [0.76, L.baseH + L.stepRise * 2.4, 0.08], [-0.76, L.baseH + L.stepRise * 2.1, 0.02], [0.052, 0.048], matWood, { embed: 0.03, radialSeg: 6, parent: animGroup });
        markNamedPart(beam1);
        makeStrutBetween('ruin_timber_beam_2', [0.76, L.baseH + L.stepRise * 3.5, -0.22], [-0.14, L.baseH + 0.06, 0.14], [0.048, 0.042], matWood, { embed: 0.03, radialSeg: 6, parent: animGroup });
    } else if (damageLevel === 'shattered_top') {
        makeStrutBetween('ruin_rebar_1', [0.76, L.baseH + L.stepRise * 4.2, -0.34], [0.16, L.baseH + L.stepRise * 3.8, -0.22], [0.016, 0.014], matIron, { embed: 0.03, radialSeg: 6, parent: animGroup });
        makeStrutBetween('ruin_rebar_2', [-0.76, L.baseH + L.stepRise * 3.4, -0.18], [-0.28, L.baseH + L.stepRise * 3.1, -0.05], [0.015, 0.013], matIron, { embed: 0.03, radialSeg: 6, parent: animGroup });
    }

    const rubbleSpecs = damageLevel === 'cracked'
        ? [
            { pos: [-0.54, L.baseH + 0.04, 0.78], s: [0.16, 0.08, 0.14], rot: [0.12, 0.4, -0.08] },
            { pos: [0.58, L.baseH + L.stepRise + 0.04, 0.46], s: [0.14, 0.07, 0.12], rot: [-0.08, 0.8, 0.14] },
            { pos: [-0.42, L.baseH + 0.05, -0.92], s: [0.18, 0.10, 0.15], rot: [0.10, -0.5, 0.06] }
        ]
        : [
            { pos: [-0.26, L.baseH + 0.09, 0.08], s: [0.42, 0.12, 0.28], rot: [0.28, 0.34, -0.22] },
            { pos: [-0.46, L.baseH + 0.07, -0.16], s: [0.34, 0.11, 0.24], rot: [-0.18, -0.45, 0.26] },
            { pos: [0.12, L.baseH + L.stepRise * 2 + 0.04, 0.44], s: [0.26, 0.09, 0.19], rot: [0.14, 0.62, -0.11] },
            { pos: [-0.52, L.baseH + L.stepRise + 0.05, 0.68], s: [0.22, 0.09, 0.18], rot: [-0.12, 0.9, 0.18] },
            { pos: [-0.36, L.baseH + 0.06, -0.92], s: [0.24, 0.12, 0.18], rot: [0.08, -0.52, 0.12] }
        ];

    for (let i = 0; i < rubbleSpecs.length; i++) {
        const rb = rubbleSpecs[i];
        const rbGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(rb.s[0], rb.s[1], rb.s[2], 0.012, 1, 2.2)));
        const rbMesh = makeMesh(`ruin_rubble_${i + 1}`, rbGeo, i % 2 === 0 ? matStone : matTrim);
        rbMesh.position.set(rb.pos[0], rb.pos[1], rb.pos[2]);
        rbMesh.rotation.set(rb.rot[0], rb.rot[1], rb.rot[2]);
        animGroup.add(rbMesh);
        rbGeo.dispose();
    }

    // 6. Protruding Dressed Ashlar Blocks & Iron Stone Clamps (Strictly Inboard of |x| <= 0.96m)
    const ashlarCoords = [
        [0.752, L.baseH + 0.22, 0.72, 0.026, 0.14, 0.24],
        [-0.752, L.baseH + 0.24, 0.64, 0.026, 0.13, 0.22],
        [0.752, L.baseH + L.stairH * 0.48, -0.02, 0.026, 0.15, 0.26],
        [0.752, L.baseH + L.stairH * 0.78, -0.66, 0.026, 0.16, 0.24],
        [-0.64, L.baseH + 0.30, -0.985, 0.22, 0.14, 0.026],
        [0.62, L.baseH + 0.56, -0.985, 0.24, 0.14, 0.026]
    ];
    for (let i = 0; i < ashlarCoords.length; i++) {
        const c = ashlarCoords[i];
        const aGeo = makeRoundedBox(c[3], c[4], c[5], 0.008, 1, L.smooth);
        const aMesh = makeMesh(`ruin_ashlar_${i + 1}`, aGeo, matTrim);
        aMesh.position.set(c[0], c[1], c[2]);
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    // Wrought-iron repair clamps + rivets on left cheek wall
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.055, 0.26, 0.006, 1, 2.6));
    const rivetGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.028, 6);
    for (const [ci, cy, cz] of [[1, L.baseH + L.stairH * 0.22, 0.36], [2, L.baseH + L.stairH * 0.58, -0.34]]) {
        const cl = makeMesh(`iron_stone_clamp_${ci}`, clampGeo, matIron);
        cl.position.set(0.752, cy, cz);
        animGroup.add(cl);
        for (const dz of [-0.085, 0.085]) {
            const rv = makeMesh(`iron_clamp_rivet_${ci}_${dz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
            rv.rotation.z = Math.PI * 0.5;
            rv.position.set(0.738, cy, cz + dz);
            animGroup.add(rv);
        }
    }
    clampGeo.dispose();
    rivetGeo.dispose();

    // 7. Organic Moss Cushions & Creeping Ruin Vines
    const mossSpots = [
        [0.70, L.baseH + L.stepRise + 0.01, 0.62, 0.16, 0.055, 0.18],
        [-0.68, L.baseH + L.stepRise * 2 + 0.01, 0.32, 0.18, 0.06, 0.15],
        [0.86, L.baseH + L.stairH * 0.72 + 0.05, 0.08, 0.14, 0.05, 0.22],
        [-0.84, L.baseH + L.stairH * 0.32 + 0.05, 0.74, 0.13, 0.045, 0.16],
        [0.54, L.baseH + 0.04, -0.90, 0.20, 0.065, 0.14]
    ];
    for (let i = 0; i < mossSpots.length; i++) {
        const m = mossSpots[i];
        const mGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 7, amp: 0.18, freq: 3.1, scaleX: m[3], scaleY: m[4], scaleZ: m[5], seed: 41 + i * 17 });
        const mMesh = makeMesh(`ruin_moss_patch_${i + 1}`, mGeo, matMoss);
        mMesh.position.set(m[0], m[1], m[2]);
        animGroup.add(mMesh);
        mGeo.dispose();
    }

    const vinePtsL = [
        [0.82, L.wallMaxH + 0.04, -0.58],
        [0.76, L.wallMaxH - 0.12, -0.44],
        [0.74, L.baseH + L.stairH * 0.74, -0.24],
        [0.73, L.baseH + L.stairH * 0.56, -0.02],
        [0.64, L.baseH + L.stairH * 0.42, 0.12]
    ];
    const vineGeoL = makeTaperedTube(vinePtsL, [0.022, 0.020, 0.018, 0.014, 0.008], 14, 6);
    const vineL = markNamedPart(makeMesh('ruin_vine_l', vineGeoL, matMoss));
    animGroup.add(vineL);
    vineGeoL.dispose();

    const vinePtsR = [
        [-0.82, L.baseH + L.stairH * 0.44, 0.12],
        [-0.74, L.baseH + L.stairH * 0.34, 0.28],
        [-0.73, L.baseH + L.stairH * 0.20, 0.46],
        [-0.62, L.baseH + 0.08, 0.58]
    ];
    const vineGeoR = makeTaperedTube(vinePtsR, [0.018, 0.016, 0.013, 0.007], 10, 6);
    const vineR = makeMesh('ruin_vine_r', vineGeoR, matMoss);
    animGroup.add(vineR);
    vineGeoR.dispose();

    // 8. Optional Weathered Iron Ruin Brazier on Front-Left Cheek Newel
    if (hasRuinBrazier) {
        const bx = L.cheekX - 0.015;
        const bz = 0.68;
        const by = frontLeftTopY;

        const pedGeo = makeRoundedBox(0.16, 0.045, 0.16, 0.008, 1, 2.5);
        const ped = markNamedPart(makeMesh('brazier_pedestal', pedGeo, matIron));
        ped.position.set(bx, by + 0.015, bz);
        animGroup.add(ped);
        pedGeo.dispose();

        const bowlProfile = [
            [0, 0.0], [0.042, 0.0], [0.052, 0.04], [0.105, 0.11],
            [0.118, 0.16], [0.098, 0.165], [0.082, 0.115], [0, 0.095]
        ];
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, 12));
        const bowl = markNamedPart(makeMesh('brazier_iron_bowl', bowlGeo, matIron));
        bowl.position.set(bx, by + 0.055, bz);
        animGroup.add(bowl);
        bowlGeo.dispose();

        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2 + 0.4;
            const pBot = [bx + Math.cos(ang) * 0.062, by + 0.025, bz + Math.sin(ang) * 0.062];
            const pTop = [bx + Math.cos(ang) * 0.092, by + 0.165, bz + Math.sin(ang) * 0.092];
            makeStrutBetween(`brazier_leg_${k + 1}`, pBot, pTop, [0.012, 0.010], matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });
        }

        const emberGeo = makeFaceted(makeSmoothBlob(0.068, { wSeg: 8, hSeg: 6, amp: 0.24, freq: 3.4, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 88 }));
        const emberCore = markNamedPart(makeMesh('brazier_ember_core', emberGeo, matEmber, false));
        emberCore.position.set(bx, by + 0.215, bz);
        animGroup.add(emberCore);
        emberGeo.dispose();
    }

    // 9. Carved Stone Rune Decal on Intact Threshold / Top Landing
    const decalHost = firstStepHost || topLandingHost;
    if (decalHost) {
        mountSurfaceDecal('stair_rune_sigil', decalHost, runeDecalMat, [0.26, 0.26], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0]
        });
    }

    // 10. Modular 2m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, L.baseH, 1.0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    const rampSlope = Math.atan2(L.stairH - L.baseH, 1.92);
    const rampLen = Math.hypot(1.92, L.stairH - L.baseH);
    addCollider({
        name: 'col_stairs_base', type: 'box', parentNode: animGroup,
        center: [0, L.baseH * 0.5, 0], halfExtents: [1.0, L.baseH * 0.5, 1.0], layer: 'architecture'
    });
    addCollider({
        name: 'col_stairs_ramp', type: 'box', parentNode: animGroup,
        center: [0, L.baseH + (L.stairH - L.baseH) * 0.5 - 0.06, 0],
        rot: [rampSlope, 0, 0],
        halfExtents: [L.innerW * 0.5, 0.12, rampLen * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_cheek_l', type: 'box', parentNode: animGroup,
        center: [L.cheekX, L.wallMaxH * 0.5, 0], halfExtents: [L.cheekW * 0.5, L.wallMaxH * 0.5, 1.0], layer: 'architecture'
    });
    addCollider({
        name: 'col_cheek_r', type: 'box', parentNode: animGroup,
        center: [-L.cheekX, L.wallMaxH * 0.42, 0], halfExtents: [L.cheekW * 0.5, L.wallMaxH * 0.42, 1.0], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}