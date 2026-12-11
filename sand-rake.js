// Asset: sand_rake | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Zen garden wooden sand rake with sculpted beveled tines, A-frame braces, brass ferrules, and skinned hanging tassel.
// Pivot: grip-center [0, 0, 0] | Tip: +Y | Crossbar span: +-Z | Spine thickness: X

export const meta = {
    id: 'sand_rake',
    name: 'Zen Sand Rake',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['tool', 'rake', 'sand_rake', 'zen', 'garden', 'feudal_japan', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'hinoki', options: ['hinoki', 'bamboo', 'charred_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.34, max: 0.64, step: 0.06 },
        tineCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasBraceAndTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Temple Hinoki Rake', values: { woodFinish: 'hinoki', accentColor: '', headWidth: 0.48, tineCount: 7, hasBraceAndTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bonsai Hand Rake', values: { woodFinish: 'bamboo', accentColor: '', headWidth: 0.34, tineCount: 5, hasBraceAndTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Courtyard Rake', values: { woodFinish: 'hinoki', accentColor: '', headWidth: 0.64, tineCount: 9, hasBraceAndTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Shrine Rake', values: { woodFinish: 'charred_cedar', accentColor: '#00E5FF', headWidth: 0.52, tineCount: 7, hasBraceAndTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Field Leveler', values: { woodFinish: 'bamboo', accentColor: '#FF9E2C', headWidth: 0.58, tineCount: 9, hasBraceAndTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['zen_sand_garden', 'bamboo_water_fountain', 'stone_garden_lantern', 'wooden_garden_bucket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeStrutBetween, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['hinoki', 'bamboo', 'charred_cedar'], 'hinoki');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headWidth = clamp(options.headWidth, 0.34, 0.64, 0.48);
    const rawTines = clampInt(options.tineCount, 5, 9, 7);
    const tineCount = rawTines % 2 === 0 ? Math.min(9, rawTines + 1) : rawTines;
    const hasBraceAndTassel = options.hasBraceAndTassel !== undefined ? Boolean(options.hasBraceAndTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, headWidth, tineCount, hasBraceAndTassel, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        hinoki: { wood: '#C89B62', woodDark: '#7C542D', brass: '#D4A24C', iron: '#3A414A', wrap: '#5A3A22', cord: '#C93B4B', gem: '#4CC98A' },
        bamboo: { wood: '#C6B369', woodDark: '#7D6E36', brass: '#C9963E', iron: '#3D444C', wrap: '#4D3B28', cord: '#3B8C5A', gem: '#F2A93B' },
        charred_cedar: { wood: '#5A4638', woodDark: '#362921', brass: '#D8A852', iron: '#2B3038', wrap: '#3A2820', cord: '#2F6FD6', gem: '#00E5FF' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.hinoki;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.024 * S,
        rShaft: 0.022 * S,
        shaftBotY: -0.50 * S,
        offhandY: -0.32 * S,
        braceCollarY: 0.42 * S,
        yokeY: 0.72 * S,
        yokeThickX: 0.068 * S,
        yokeH: 0.092 * S,
        yokeW: 0.108 * S,
        headW: headWidth * S,
        halfHeadW: headWidth * 0.5 * S,
        barY: 0.785 * S,
        barH: 0.062 * S,
        barThickX: 0.056 * S,
        tineH: 0.135 * S,
        tineBaseW: 0.032 * S,
        tineTipW: 0.014 * S,
        tineThickX: 0.042 * S,
        tineCount,
        hasBraceAndTassel: hasBraceAndTassel ? 1 : 0,
        rRivet: 0.0085 * S
    });

    const matWood = makeMat('mat_rake_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_rake_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_rake_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_rake_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matWrap = makeMat('mat_rake_wrap', 'secondary_trim', {
        color: pal.wrap, roughness: 0.78, metalness: 0.04, microKind: 'leather'
    });
    const matCord = makeMat('mat_rake_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_rake_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.hinoki;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_rake_wood) matByName.mat_rake_wood.color.set(p.wood);
        if (matByName.mat_rake_wood_dark) matByName.mat_rake_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rake_brass) matByName.mat_rake_brass.color.set(p.brass);
        if (matByName.mat_rake_wrap) matByName.mat_rake_wrap.color.set(p.wrap);
        if (matByName.mat_rake_cord) matByName.mat_rake_cord.color.set(p.cord);
        if (matByName.mat_rake_gem) {
            matByName.mat_rake_gem.color.set(g);
            setDayEmissive(matByName.mat_rake_gem, g, 0.25);
            setNightEmissive(matByName.mat_rake_gem, g, 1.4);
        }
    });

    const shaftGroup = markNamedPart(makeGroup('rake_shaft_group'));
    const headGroup = markNamedPart(makeGroup('rake_head_group'));
    animGroup.add(shaftGroup, headGroup);

    // 1. Primary sculpted grip anchored at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matWrap, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'rake_primary_grip'
    });
    shaftGroup.add(markNamedPart(gripRes.group));

    // 2. Lower shaft, offhand wrap & sculpted butt finial
    const latheSeg = lodSeg(16, 10);
    const lowShaftGeo = makeLatheProfile([
        [0, L.shaftBotY + 0.02 * S],
        [L.rShaft * 0.94, L.shaftBotY + 0.02 * S],
        [L.rShaft * 1.02, L.offhandY - 0.08 * S],
        [L.rShaft * 1.06, L.offhandY],
        [L.rShaft * 1.02, L.offhandY + 0.08 * S],
        [L.rShaft * 0.98, gripRes.pommelBottomY + 0.03 * S],
        [0, gripRes.pommelBottomY + 0.03 * S]
    ], latheSeg);
    shaftGroup.add(markNamedPart(makeMesh('rake_lower_shaft', lowShaftGeo, matWood)));
    lowShaftGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.05, L.offhandY - 0.075 * S, L.offhandY + 0.075 * S, {
        turns: 5.5, samples: lodSeg(48, 28), thickness: 0.006 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    shaftGroup.add(markNamedPart(makeMesh('rake_offhand_wrap', offhandWrapGeo, matWrap)));
    offhandWrapGeo.dispose();

    for (const [idx, fy] of [L.offhandY - 0.082 * S, L.offhandY + 0.082 * S].entries()) {
        const ferGeo = makeLatheProfile([
            [0, fy - 0.014 * S],
            [L.rShaft * 1.18, fy - 0.012 * S],
            [L.rShaft * 1.24, fy],
            [L.rShaft * 1.18, fy + 0.012 * S],
            [0, fy + 0.014 * S]
        ], latheSeg);
        shaftGroup.add(makeMesh(`rake_offhand_ferrule_${idx === 0 ? 'bot' : 'top'}`, ferGeo, matBrass));
        ferGeo.dispose();
    }

    const buttCapGeo = makeLatheProfile([
        [0, L.shaftBotY - 0.036 * S],
        [L.rShaft * 0.72, L.shaftBotY - 0.032 * S],
        [L.rShaft * 1.32, L.shaftBotY - 0.010 * S],
        [L.rShaft * 1.28, L.shaftBotY + 0.022 * S],
        [L.rShaft * 1.05, L.shaftBotY + 0.034 * S],
        [0, L.shaftBotY + 0.034 * S]
    ], latheSeg);
    shaftGroup.add(markNamedPart(makeMesh('rake_butt_cap', buttCapGeo, matBrass)));
    buttCapGeo.dispose();

    // 3. Upper tapered bamboo/hinoki shaft with carved node rings & mid brass band
    const upStart = gripRes.topY - 0.02 * S;
    const upEnd = L.yokeY + 0.02 * S;
    const node1Y = upStart + (upEnd - upStart) * 0.34;
    const node2Y = upStart + (upEnd - upStart) * 0.68;
    const upShaftGeo = makeLatheProfile([
        [0, upStart],
        [L.rShaft * 1.02, upStart],
        [L.rShaft * 0.98, node1Y - 0.016 * S],
        [L.rShaft * 1.14, node1Y],
        [L.rShaft * 0.96, node1Y + 0.016 * S],
        [L.rShaft * 0.94, node2Y - 0.016 * S],
        [L.rShaft * 1.10, node2Y],
        [L.rShaft * 0.94, node2Y + 0.016 * S],
        [L.rShaft * 1.04, upEnd],
        [0, upEnd]
    ], latheSeg);
    shaftGroup.add(markNamedPart(makeMesh('rake_upper_shaft', upShaftGeo, matWood)));
    upShaftGeo.dispose();

    const midBandGeo = makeLatheProfile([
        [0, node1Y - 0.022 * S],
        [L.rShaft * 1.20, node1Y - 0.018 * S],
        [L.rShaft * 1.26, node1Y],
        [L.rShaft * 1.20, node1Y + 0.018 * S],
        [0, node1Y + 0.022 * S]
    ], latheSeg);
    shaftGroup.add(makeMesh('rake_mid_brass_band', midBandGeo, matBrass));
    midBandGeo.dispose();

    // 4. Mortise-and-tenon yoke block + brass medallion bezel + core_pivot jade talisman
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeThickX, L.yokeH, L.yokeW, 0.012 * S, 2, 2.45), 0.12);
    const yokeMesh = markNamedPart(makeMesh('rake_yoke_block', yokeGeo, matWoodDark));
    yokeMesh.position.set(0, L.yokeY, 0);
    headGroup.add(yokeMesh);
    yokeGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [0, -0.010 * S],
        [0.032 * S, -0.010 * S],
        [0.036 * S, 0.004 * S],
        [0.028 * S, 0.012 * S],
        [0, 0.012 * S]
    ], latheSeg);
    const bezelF = makeMesh('rake_yoke_bezel_f', bezelGeo, matBrass);
    bezelF.rotation.z = -Math.PI * 0.5;
    bezelF.position.set(L.yokeThickX * 0.48, L.yokeY, 0);
    headGroup.add(bezelF);

    const bossB = makeMesh('rake_yoke_boss_b', bezelGeo, matBrass);
    bossB.rotation.z = Math.PI * 0.5;
    bossB.position.set(-L.yokeThickX * 0.48, L.yokeY, 0);
    headGroup.add(bossB);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headGroup, [L.yokeThickX * 0.58, L.yokeY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    corePivot.add(makeMesh('rake_jade_core', gemGeo, matGem, false));
    gemGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`rake_yoke_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.yokeThickX * 0.49), L.yokeY + 0.024 * S, sz * (L.yokeW * 0.34));
            headGroup.add(riv);
        }
    }

    // 5. Sculpted Zen crossbar beam (spanning +-Z) + leveling spine + brass end-caps
    const hw = L.halfHeadW;
    const barGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, -L.barH * 0.36],
        [-hw * 0.55, -L.barH * 0.50],
        [0, -L.barH * 0.58],
        [hw * 0.55, -L.barH * 0.50],
        [hw, -L.barH * 0.36],
        [hw * 0.96, L.barH * 0.48],
        [0, L.barH * 0.52],
        [-hw * 0.96, L.barH * 0.48]
    ], L.barThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const barMesh = markNamedPart(makeMesh('rake_crossbar', barGeo, matWood));
    barMesh.position.set(0, L.barY, 0);
    headGroup.add(barMesh);
    barGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barThickX * 0.42, L.barH * 0.52, L.headW * 0.88, 0.008 * S, 2, 2.4), 0.10);
    const spineMesh = markNamedPart(makeMesh('rake_leveling_spine', spineGeo, matWoodDark));
    spineMesh.position.set(-L.barThickX * 0.42, L.barY - 0.004 * S, 0);
    headGroup.add(spineMesh);
    spineGeo.dispose();

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barThickX * 1.14, L.barH * 0.96, 0.036 * S, 0.009 * S, 2, 2.5), 0.14);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`rake_endcap_${sz > 0 ? 'f' : 'b'}`, endCapGeo, matBrass);
        cap.position.set(0, L.barY + 0.002 * S, sz * (hw - 0.006 * S));
        headGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`rake_end_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
            riv.position.set(sx * (L.barThickX * 0.58), L.barY + 0.002 * S, sz * (hw - 0.008 * S));
            headGroup.add(riv);
        }
    }
    endCapGeo.dispose();

    // 6. 512px carved Zen Seigaiha wave crest decal on crossbar front & back
    const waveDecalMat = makeCanvasDecal('mat_rake_wave_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.woodDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.wood;
        ctx2d.lineWidth = 8;
        for (let col = 0; col < 5; col++) {
            const cx = w * (0.14 + col * 0.18);
            const cy = h * 0.74;
            for (const r of [56, 38, 20]) {
                ctx2d.beginPath();
                ctx2d.arc(cx, cy, r, Math.PI * 1.12, Math.PI * 1.88);
                ctx2d.stroke();
            }
        }
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.30, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.24 });

    mountSurfaceDecal('rake_wave_decal_f', barMesh, waveDecalMat, [Math.min(0.18 * S, L.headW * 0.46), L.barH * 0.64], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: headGroup
    });
    mountSurfaceDecal('rake_wave_decal_b', spineMesh, waveDecalMat, [Math.min(0.16 * S, L.headW * 0.42), L.barH * 0.42], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: headGroup
    });

    // 7. Sculpted chunky sand-grooving tines with brass ferrule shoes
    const tineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.tineBaseW * 0.5, -0.018 * S],
        [L.tineBaseW * 0.5, -0.018 * S],
        [L.tineBaseW * 0.42, L.tineH * 0.35],
        [L.tineTipW * 0.5, L.tineH],
        [-L.tineTipW * 0.5, L.tineH],
        [-L.tineBaseW * 0.42, L.tineH * 0.35]
    ], L.tineThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);

    const tineShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tineThickX * 1.14, 0.022 * S, L.tineBaseW * 1.06, 0.005 * S, 2, 2.4), 0.12);
    const tineSpan = (hw - 0.048 * S) * 2;
    const tineBaseY = L.barY + L.barH * 0.42;

    for (let i = 0; i < L.tineCount; i++) {
        const u = L.tineCount > 1 ? i / (L.tineCount - 1) - 0.5 : 0;
        const tz = u * tineSpan;
        const tine = makeMesh(`rake_tine_${i + 1}`, tineGeo, i % 2 === 0 ? matWoodDark : matWood);
        tine.position.set(0, tineBaseY, tz);
        headGroup.add(tine);

        const shoe = makeMesh(`rake_tine_collar_${i + 1}`, tineShoeGeo, matIron);
        shoe.position.set(0, tineBaseY + 0.008 * S, tz);
        headGroup.add(shoe);
    }
    tineGeo.dispose();
    tineShoeGeo.dispose();

    // 8. Optional A-frame twin support braces + skinned hanging cord tassel
    if (hasBraceAndTassel) {
        const collarGeo = makeLatheProfile([
            [0, L.braceCollarY - 0.028 * S],
            [L.rShaft * 1.32, L.braceCollarY - 0.022 * S],
            [L.rShaft * 1.44, L.braceCollarY],
            [L.rShaft * 1.32, L.braceCollarY + 0.022 * S],
            [0, L.braceCollarY + 0.028 * S]
        ], latheSeg);
        shaftGroup.add(markNamedPart(makeMesh('rake_brace_collar', collarGeo, matBrass)));
        collarGeo.dispose();

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barThickX * 1.12, 0.036 * S, 0.038 * S, 0.007 * S, 2, 2.5), 0.12);
        const anchorZ = hw * 0.66;
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(
                `rake_brace_${tag}`,
                [0, L.braceCollarY + 0.006 * S, sz * (L.rShaft * 0.9)],
                [0, L.barY - L.barH * 0.36, sz * anchorZ],
                [0.011 * S, 0.010 * S],
                matWoodDark,
                { embed: 0.016 * S, radialSeg: lodSeg(10, 6), parent: headGroup }
            );
            const brk = makeMesh(`rake_brace_bracket_${tag}`, bracketGeo, matBrass);
            brk.position.set(0, L.barY - L.barH * 0.36, sz * anchorZ);
            headGroup.add(brk);
        }
        bracketGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const hangRing = makeMesh('rake_hanging_ring', ringGeo, matBrass);
        hangRing.position.set(0, L.shaftBotY - 0.044 * S, 0);
        shaftGroup.add(hangRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', shaftGroup, [0, L.shaftBotY - 0.052 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('rake_hanging_tassel', [
            [0, 0, 0],
            [0.007 * S, -0.068 * S, -0.008 * S],
            [0.012 * S, -0.135 * S, -0.014 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }
    rivetGeo.dispose();

    // 9. Sockets & analytical colliders
    const tipY = tineBaseY + L.tineH;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(shaftGroup, { name: 'col_rake_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_rake_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}