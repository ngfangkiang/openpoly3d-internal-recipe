// Asset: shinobi_kunai | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi shinobi kunai with forged finger ring, fuller blade, and skinned seal talisman.
// Pivot: grip-center [0,0,0] | Tip: +Y | Cutting Edge: +/-Z | Spine: X

export const meta = {
    id: 'shinobi_kunai',
    name: 'Shinobi Kunai',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'throwable_blade', 'energy_core'],
    sceneTags: ['weapon', 'kunai', 'dagger', 'ninja', 'assassin', 'feudal_japan', 'vinyl_chibi'],
    region: ['feudal_japan'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        guardStyle: { type: 'select', group: 'structure', default: 'classic', options: ['classic', 'barbed', 'tsuba'] },
        hasSealTalisman: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Shadow Kunai', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.30, guardStyle: 'classic', hasSealTalisman: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Scout Kunai', values: { rarity: 'rare', accentColor: '', bladeLength: 0.24, guardStyle: 'classic', hasSealTalisman: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Shinobi Fang', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.38, guardStyle: 'barbed', hasSealTalisman: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Chakra Night Kunai', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.32, guardStyle: 'tsuba', hasSealTalisman: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Parrying Fang Kunai', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.28, guardStyle: 'barbed', hasSealTalisman: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['feudal_shinobi_shuriken', 'crimson_katana_blade', 'shadow_ninja_hood', 'feudal_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, wrapRibbonOnSurface,
        makeBeveledExtrude, makeRoundedBox, makeDiamondBlade, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.24, 0.38, 0.30);
    const guardStyle = pick(options.guardStyle, ['classic', 'barbed', 'tsuba'], 'classic');
    const hasSealTalisman = options.hasSealTalisman !== undefined ? Boolean(options.hasSealTalisman) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardStyle, hasSealTalisman, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#B8C4D0', guard: '#525964', core: '#2E333B', wrap: '#4A3828', talisman: '#E8DFC8', glow: '#2F81F7' },
        epic: { blade: '#9BA8BC', guard: '#483D66', core: '#222630', wrap: '#362A3E', talisman: '#D9534F', glow: '#A371F7' },
        legendary: { blade: '#CCD6E0', guard: '#D4A24C', core: '#2A2F38', wrap: '#C93B4B', talisman: '#FFF6E5', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const guardHalfWBase = guardStyle === 'tsuba' ? 0.078 : (guardStyle === 'barbed' ? 0.056 : 0.048);
    const L = strictLayout({
        S,
        gripLen: 0.165 * S,
        rGrip: 0.0175 * S,
        rRingOuter: 0.040 * S,
        rRingInner: 0.023 * S,
        ringCenterY: -0.148 * S,
        ringThickX: 0.020 * S,
        guardY: 0.104 * S,
        guardHalfW: guardHalfWBase * S,
        guardThickX: 0.044 * S,
        ricassoY: 0.142 * S,
        bladeBaseY: 0.158 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.068 * S,
        bladeWShoulder: 0.118 * S,
        bladeThickX: 0.036 * S
    });

    const matBlade = makeMat('mat_kunai_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_kunai_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_kunai_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matWrap = makeMat('mat_kunai_wrap', 'secondary_trim', { color: pal.wrap, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTalisman = makeMat('mat_kunai_talisman', 'cloth_accent', { color: pal.talisman, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_kunai_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kunai_blade) matByName.mat_kunai_blade.color.set(p.blade);
        if (matByName.mat_kunai_guard) matByName.mat_kunai_guard.color.set(p.guard);
        if (matByName.mat_kunai_core) matByName.mat_kunai_core.color.set(p.core);
        if (matByName.mat_kunai_wrap) matByName.mat_kunai_wrap.color.set(p.wrap);
        if (matByName.mat_kunai_talisman) matByName.mat_kunai_talisman.color.set(p.talisman);
        if (matByName.mat_kunai_gem) {
            matByName.mat_kunai_gem.color.set(g);
            setDayEmissive(matByName.mat_kunai_gem, g, 0.30);
            setNightEmissive(matByName.mat_kunai_gem, g, 1.45);
        }
    });

    // 1. Ergonomic wrapped handle (centered strictly at y = 0)
    const halfGrip = L.gripLen * 0.5;
    const gripProfile = [
        [0, -halfGrip], [L.rGrip * 0.92, -halfGrip], [L.rGrip * 1.06, -halfGrip * 0.55],
        [L.rGrip * 0.94, 0], [L.rGrip * 1.08, halfGrip * 0.55], [L.rGrip * 0.96, halfGrip], [0, halfGrip]
    ];
    const gripCoreGeo = makeLatheProfile(gripProfile, 14, [0.88, 1.0, 1.12]);
    const gripCore = markNamedPart(makeMesh('kunai_grip_core', gripCoreGeo, matCore));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (y, t) => L.rGrip * (0.98 + 0.08 * Math.sin(t * Math.PI)),
        -halfGrip * 0.86, halfGrip * 0.86,
        { turns: 6.5, samples: 68, thickness: 0.006 * S, width: 0.017 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const gripWrap = markNamedPart(makeMesh('kunai_grip_wrap', wrapGeo, matWrap));
    gripWrap.scale.set(0.90, 1.0, 1.12);
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    const knotGeo = makeRoundedBox(0.012 * S, 0.020 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    const gripKnot = makeMesh('kunai_grip_knot', knotGeo, matWrap);
    gripKnot.position.set(L.rGrip * 0.82, -halfGrip * 0.42, L.rGrip * 0.58);
    gripKnot.rotation.set(0.18, 0.32, -0.22);
    animGroup.add(gripKnot);
    knotGeo.dispose();

    // Lower & upper forged ferrules
    const botCollarGeo = makeLatheProfile([
        [0, -0.098 * S], [0.022 * S, -0.098 * S], [0.026 * S, -0.086 * S],
        [0.024 * S, -0.072 * S], [0.020 * S, -0.068 * S], [0, -0.068 * S]
    ], 12, [0.92, 1.0, 1.14]);
    const botCollar = markNamedPart(makeMesh('kunai_collar_bot', botCollarGeo, matGuard));
    animGroup.add(botCollar);
    botCollarGeo.dispose();

    const topCollarGeo = makeLatheProfile([
        [0, 0.068 * S], [0.021 * S, 0.068 * S], [0.026 * S, 0.076 * S],
        [0.029 * S, 0.090 * S], [0.025 * S, 0.098 * S], [0, 0.098 * S]
    ], 12, [0.92, 1.0, 1.18]);
    const topCollar = markNamedPart(makeMesh('kunai_collar_top', topCollarGeo, matGuard));
    animGroup.add(topCollar);
    topCollarGeo.dispose();

    // 2. Signature forged kunai finger ring
    const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.028 * S, 0.006 * S, 2, 2.4));
    const pommelNeck = makeMesh('kunai_pommel_neck', neckGeo, matCore);
    pommelNeck.position.set(0, -0.104 * S, 0);
    animGroup.add(pommelNeck);
    neckGeo.dispose();

    const ringOuterPts = [];
    const ringInnerPts = [];
    const ringSegs = 16;
    for (let i = 0; i < ringSegs; i++) {
        const aOuter = (i / ringSegs) * Math.PI * 2;
        const aInner = -(i / ringSegs) * Math.PI * 2;
        ringOuterPts.push([Math.cos(aOuter) * L.rRingOuter, Math.sin(aOuter) * L.rRingOuter]);
        ringInnerPts.push([Math.cos(aInner) * L.rRingInner, Math.sin(aInner) * L.rRingInner]);
    }
    const ringGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ringOuterPts, L.ringThickX, 0.0045 * S, {
        axis: 'x', bevelSegments: 2, holes: [ringInnerPts]
    }), 0.14);
    const fingerRing = markNamedPart(makeMesh('kunai_finger_ring', ringGeo, matGuard));
    fingerRing.position.set(0, L.ringCenterY, 0);
    animGroup.add(fingerRing);
    ringGeo.dispose();

    const bossGeo = makeRoundedBox(0.008 * S, 0.018 * S, 0.020 * S, 0.003 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const boss = makeMesh(`kunai_ring_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matGuard);
        boss.position.set(sx * 0.012 * S, -0.106 * S, 0);
        animGroup.add(boss);
    }
    bossGeo.dispose();

    // 3. Sculpted shoulder bolster / guard + chakra core + ricasso
    const hw = L.guardHalfW;
    const guardPts = guardStyle === 'tsuba'
        ? [[-hw, -0.012 * S], [-hw * 0.72, -0.024 * S], [0, -0.028 * S], [hw * 0.72, -0.024 * S], [hw, -0.012 * S], [hw, 0.014 * S], [hw * 0.68, 0.028 * S], [0, 0.032 * S], [-hw * 0.68, 0.028 * S], [-hw, 0.014 * S]]
        : [[-hw, 0.008 * S], [-hw * 0.65, -0.020 * S], [0, -0.026 * S], [hw * 0.65, -0.020 * S], [hw, 0.008 * S], [hw * 0.80, 0.028 * S], [0, 0.034 * S], [-hw * 0.80, 0.028 * S]];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardThickX, 0.007 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    }), 0.14);
    const guardMesh = markNamedPart(makeMesh('kunai_bolster_guard', guardGeo, matGuard));
    guardMesh.position.set(0, L.guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    if (guardStyle === 'tsuba') {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.032 * S, 0.022 * S, 0.006 * S, 2, 2.5));
        for (const sz of [-1, 1]) {
            const cap = makeMesh(`kunai_tsuba_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
            cap.position.set(0, L.guardY + 0.002 * S, sz * (hw - 0.004 * S));
            animGroup.add(cap);
        }
        capGeo.dispose();
    } else if (guardStyle === 'barbed') {
        const barbPts = [
            [0, -0.012 * S], [0.038 * S, 0.004 * S], [0.056 * S, 0.044 * S],
            [0.034 * S, 0.026 * S], [0.006 * S, 0.020 * S]
        ];
        const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(barbPts, L.guardThickX * 0.56, 0.004 * S, {
            axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
        }), 0.15);
        for (const sz of [-1, 1]) {
            const barb = markNamedPart(makeMesh(`kunai_barb_${sz > 0 ? 'f' : 'b'}`, barbGeo, matBlade));
            barb.position.set(0, L.guardY + 0.014 * S, sz * (hw * 0.76));
            if (sz < 0) barb.rotation.y = Math.PI;
            animGroup.add(barb);
        }
        barbGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.guardY + 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.021 * S, 0)));
    corePivot.add(makeMesh('kunai_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = makeBeveledExtrude([
        [-0.016 * S, 0], [0, -0.016 * S], [0.016 * S, 0], [0, 0.016 * S]
    ], 0.008 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 });
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`kunai_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.position.set(sx * (L.guardThickX * 0.48), L.guardY + 0.002 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.86, 0.052 * S, L.bladeWBase * 1.08, 0.008 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('kunai_bolster_core', ricassoGeo, matCore));
    ricasso.position.set(0, L.ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`kunai_bolster_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.46), L.guardY + 0.004 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 256px Shinobi clan crest decal mounted on both +X and -X ricasso faces
    const crestMat = makeCanvasDecal('mat_kunai_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30, clipCircle: true });
    mountSurfaceDecal('kunai_ricasso_crest_l', ricasso, crestMat, [0.034 * S, 0.034 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('kunai_ricasso_crest_r', ricasso, crestMat, [0.034 * S, 0.034 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 4. Faceted leaf-diamond kunai blade + central forged fuller + chakra edge runes
    const bladeGeo = bakeConvexEdgeHighlight(
        makeDiamondBlade(L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.28),
        0.15
    );
    const bladeMesh = markNamedPart(makeMesh('kunai_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const fullerGeo = bakeConvexEdgeHighlight(
        makeDiamondBlade(L.bladeLen * 0.58, L.bladeWBase * 0.42, L.bladeWShoulder * 0.34, L.bladeThickX * 1.14, 0.24),
        0.10
    );
    const fullerMesh = markNamedPart(makeMesh('kunai_blade_fuller', fullerGeo, matCore));
    fullerMesh.position.set(0, L.bladeBaseY + 0.016 * S, 0);
    animGroup.add(fullerMesh);
    fullerGeo.dispose();

    const runeLen = L.bladeLen * (roleProfile.enableEnergyCore ? 0.36 : 0.26);
    const runeGeo = makeRoundedBox(0.0045 * S, runeLen, 0.011 * S, 0.0018 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const rune = makeMesh(`kunai_blade_rune_${sx > 0 ? 'l' : 'r'}`, runeGeo, matGem, false);
        rune.position.set(sx * (L.bladeThickX * 0.56), L.bladeBaseY + 0.024 * S + runeLen * 0.5, 0);
        animGroup.add(rune);
    }
    runeGeo.dispose();

    const stopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.88, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const stop = makeMesh(`kunai_shoulder_notch_${sz > 0 ? 'f' : 'b'}`, stopGeo, matGuard);
        stop.position.set(0, L.bladeBaseY + 0.010 * S, sz * (L.bladeWBase * 0.46));
        animGroup.add(stop);
    }
    stopGeo.dispose();

    // 5. Optional skinned seal talisman ribbon hanging from pommel ring (<= 0.14m)
    if (hasSealTalisman) {
        const loopGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);
        const sealLoop = makeMesh('kunai_seal_loop', loopGeo, matGuard);
        sealLoop.position.set(0, L.ringCenterY - L.rRingOuter + 0.003 * S, 0);
        animGroup.add(sealLoop);
        loopGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
        const sealBead = makeMesh('kunai_seal_bead', beadGeo, matGem, false);
        sealBead.position.set(0, L.ringCenterY - L.rRingOuter - 0.009 * S, 0);
        animGroup.add(sealBead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.ringCenterY - L.rRingOuter - 0.012 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const talisman = makeSkinnedTube('kunai_talisman_ribbon', [
            [0, 0, 0], [0.008 * S, -0.062 * S, -0.012 * S], [0.016 * S, -0.132 * S, -0.020 * S]
        ], [0.016 * S, 0.021 * S, 0.014 * S], matTalisman, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.16
        });
        for (const b of talisman.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const cordGeo = makeTaperedTube([
            [0, 0, 0], [-0.010 * S, -0.034 * S, 0.012 * S], [-0.016 * S, -0.066 * S, 0.018 * S]
        ], [0.0055 * S, 0.0045 * S, 0.0025 * S], 8, 6);
        const cordMesh = makeMesh('kunai_talisman_cord', cordGeo, matWrap);
        tasselPivot.add(cordMesh);
        cordGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_kunai_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}