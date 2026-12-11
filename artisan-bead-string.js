// Asset: artisan_bead_string | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Coiled vinyl-chibi artisan bead string with faceted cardinal gems, guru focal bead, brass clasp, and skinned silk tassel.
export const meta = {
    id: 'artisan_bead_string',
    name: 'Artisan Bead String',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'charm_relic'],
    sceneTags: ['bead_string', 'beads', 'necklace', 'mala', 'charm', 'loot', 'pickup', 'jewelry', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jade_gold', options: ['jade_gold', 'sandalwood_amber', 'cobalt_pearl', 'ruby_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beadCount: { type: 'number', group: 'proportion', default: 16, min: 12, max: 20, step: 2 },
        hasTassel: { type: 'boolean', group: 'structure', default: true },
        hasSpacerCaps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Jade Strand', values: { colorway: 'jade_gold', accentColor: '', beadCount: 16, hasTassel: true, hasSpacerCaps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Simple Prayer Loop', values: { colorway: 'sandalwood_amber', accentColor: '', beadCount: 12, hasTassel: false, hasSpacerCaps: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Royal Mala', values: { colorway: 'ruby_obsidian', accentColor: '', beadCount: 20, hasTassel: true, hasSpacerCaps: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Celestial Strand', values: { colorway: 'cobalt_pearl', accentColor: '#00E5FF', beadCount: 16, hasTassel: true, hasSpacerCaps: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimal Sandalwood Tassel', values: { colorway: 'sandalwood_amber', accentColor: '#FF9E2C', beadCount: 14, hasTassel: true, hasSpacerCaps: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'ornate_brass_compass', 'velvet_jewelry_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jade_gold', 'sandalwood_amber', 'cobalt_pearl', 'ruby_obsidian'], 'jade_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beadCount = clampInt(options.beadCount, 12, 20, 16);
    const hasTassel = options.hasTassel !== undefined ? Boolean(options.hasTassel) : true;
    const hasSpacerCaps = options.hasSpacerCaps !== undefined ? Boolean(options.hasSpacerCaps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, beadCount, hasTassel, hasSpacerCaps, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: hasSpacerCaps ? 'epic' : 'rare'
    });

    const PALETTES = {
        jade_gold: { bead: '#3B9E78', beadRough: 0.34, cord: '#B83242', metal: '#D4A24C', gem: '#6BF5C2', sealBg: '#275946' },
        sandalwood_amber: { bead: '#8C5230', beadRough: 0.62, cord: '#5A3222', metal: '#C99644', gem: '#FF9E2C', sealBg: '#4A2B18' },
        cobalt_pearl: { bead: '#2F6FD6', beadRough: 0.30, cord: '#2A3448', metal: '#B8C4D0', gem: '#00E5FF', sealBg: '#1C3566' },
        ruby_obsidian: { bead: '#3A3E4A', beadRough: 0.28, cord: '#A6283C', metal: '#E0AE4E', gem: '#FF3B6B', sealBg: '#4D1A28' }
    };
    const pal = PALETTES[colorway] || PALETTES.jade_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const rBead = 0.025 * S;
    const rGuru = 0.034 * S;
    const targetPerim = (beadCount + 1.5) * (rBead * 2.16);
    const loopRx = targetPerim / 5.82;
    const loopRz = loopRx * 0.86;

    const L = strictLayout({
        S,
        beadCount,
        rBead,
        rGuru,
        rCord: 0.0062 * S,
        rSpacer: 0.0155 * S,
        rClasp: 0.0145 * S,
        claspLen: 0.044 * S,
        loopRx,
        loopRz,
        tasselLen: 0.135 * S,
        rTasselBase: 0.013 * S,
        rTasselTip: 0.024 * S
    });

    const matBead = makeMat('mat_bead_primary', 'primary_surface', {
        color: pal.bead, roughness: pal.beadRough, metalness: 0.04,
        clearcoat: 0.35, clearcoatRoughness: 0.24, aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matCord = makeMat('mat_silk_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_cardinal_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.08,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_guru_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = pal.sealBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.26, cy + Math.sin(a) * r * 0.26);
            ctx.lineTo(cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66);
            ctx.stroke();
        }
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jade_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_bead_primary) {
            matByName.mat_bead_primary.color.set(p.bead);
            setBasePbr(matByName.mat_bead_primary, { roughness: p.beadRough, metalness: 0.04 });
        }
        if (matByName.mat_silk_cord) matByName.mat_silk_cord.color.set(p.cord);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.metal);
        if (matByName.mat_cardinal_gem) {
            matByName.mat_cardinal_gem.color.set(g);
            setDayEmissive(matByName.mat_cardinal_gem, g, 0.20);
            setNightEmissive(matByName.mat_cardinal_gem, g, 1.35);
        }
        if (matByName.mat_guru_seal_decal) {
            setDayEmissive(matByName.mat_guru_seal_decal, g, 0.12);
            setNightEmissive(matByName.mat_guru_seal_decal, g, 0.95);
        }
    });

    const evalLoop = (t) => {
        const a = t * Math.PI * 2;
        const wave = 1.0 + 0.055 * Math.cos(a * 2);
        const x = Math.sin(a) * L.loopRx * wave;
        const z = Math.cos(a) * L.loopRz;
        const frontLift = Math.pow(Math.max(0, Math.cos(a)), 3);
        const y = L.rBead + (L.rGuru - L.rBead) * frontLift;
        return [x, y, z];
    };

    const evalTangent = (t) => {
        const eps = 0.002;
        const p0 = evalLoop((t - eps + 1) % 1);
        const p1 = evalLoop((t + eps) % 1);
        return new THREE.Vector3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
    };

    const upVec = new THREE.Vector3(0, 1, 0);

    // 1. Continuous braided silk cord loop
    const cordPts = [];
    const cordSamples = lodSeg(40, 24);
    for (let i = 0; i < cordSamples; i++) {
        cordPts.push(evalLoop(i / cordSamples));
    }
    const cordGeo = makeTaperedTube(cordPts, L.rCord, lodSeg(48, 28), lodSeg(8, 6), { closed: true });
    animGroup.add(markNamedPart(makeMesh('bead_cord_loop', cordGeo, matCord)));
    cordGeo.dispose();

    // 2. Shared bead & hardware geometries
    const beadSegs = lodSeg(14, 10);
    const stdBeadGeo = makeLatheProfile([
        [0, -L.rBead * 0.88], [L.rBead * 0.42, -L.rBead * 0.88], [L.rBead * 0.82, -L.rBead * 0.62],
        [L.rBead, -L.rBead * 0.16], [L.rBead * 0.95, 0], [L.rBead, L.rBead * 0.16],
        [L.rBead * 0.82, L.rBead * 0.62], [L.rBead * 0.42, L.rBead * 0.88], [0, L.rBead * 0.88]
    ], beadSegs);

    const gemBeadRaw = makeLatheProfile([
        [0, -L.rBead * 1.02], [L.rBead * 0.56, -L.rBead * 0.94], [L.rBead * 1.12, -L.rBead * 0.28],
        [L.rBead * 1.12, L.rBead * 0.28], [L.rBead * 0.56, L.rBead * 0.94], [0, L.rBead * 1.02]
    ], 8);
    const gemBeadGeo = bakeConvexEdgeHighlight(makeFaceted(gemBeadRaw));

    const spacerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.0055 * S], [L.rSpacer * 0.72, -0.0055 * S], [L.rSpacer, -0.0022 * S],
        [L.rSpacer, 0.0022 * S], [L.rSpacer * 0.72, 0.0055 * S], [0, 0.0055 * S]
    ], lodSeg(12, 8)));

    const capRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.0036 * S], [L.rBead * 0.64, -0.0036 * S], [L.rBead * 0.72, 0],
        [L.rBead * 0.54, 0.0036 * S], [0, 0.0036 * S]
    ], lodSeg(12, 8)));

    // 3. Populate beads along the closed loop (skipping t=0 Guru Bead and t=0.5 Back Clasp)
    const halfCount = Math.floor(L.beadCount / 2);
    const cardinalIndices = new Set([Math.max(1, Math.round(halfCount * 0.5))]);
    let beadIdx = 1;

    for (const sideSign of [1, -1]) {
        for (let i = 1; i < halfCount; i++) {
            const frac = i / halfCount;
            const t = sideSign > 0 ? frac * 0.5 : 1.0 - frac * 0.5;
            const pos = evalLoop(t);
            const tan = evalTangent(t);
            const isCardinal = cardinalIndices.has(i);
            const meshName = isCardinal ? `bead_cardinal_${beadIdx}` : `bead_main_${beadIdx}`;
            const beadMesh = makeMesh(meshName, isCardinal ? gemBeadGeo : stdBeadGeo, isCardinal ? matGem : matBead);
            beadMesh.position.set(pos[0], pos[1], pos[2]);
            beadMesh.quaternion.setFromUnitVectors(upVec, tan);
            beadMesh.rotateY((rand() - 0.5) * 0.25);
            animGroup.add(beadMesh);

            if (hasSpacerCaps) {
                const spacerT = sideSign > 0
                    ? (frac - 0.5 / halfCount) * 0.5
                    : 1.0 - (frac - 0.5 / halfCount) * 0.5;
                const spPos = evalLoop(spacerT);
                const spTan = evalTangent(spacerT);
                const spMesh = makeMesh(`bead_spacer_${beadIdx}`, spacerGeo, matMetal);
                spMesh.position.set(spPos[0], spPos[1], spPos[2]);
                spMesh.quaternion.setFromUnitVectors(upVec, spTan);
                animGroup.add(spMesh);

                if (isCardinal) {
                    for (const pole of [-1, 1]) {
                        const cap = makeMesh(`cardinal_cap_${beadIdx}_${pole > 0 ? 'a' : 'b'}`, capRingGeo, matMetal);
                        cap.position.set(
                            pos[0] + tan.x * pole * L.rBead * 0.90,
                            pos[1] + tan.y * pole * L.rBead * 0.90,
                            pos[2] + tan.z * pole * L.rBead * 0.90
                        );
                        cap.quaternion.setFromUnitVectors(upVec, tan);
                        animGroup.add(cap);
                    }
                }
            }
            beadIdx += 1;
        }
    }
    stdBeadGeo.dispose();
    gemBeadGeo.dispose();
    spacerGeo.dispose();
    capRingGeo.dispose();

    // 4. Front Guru Focal Bead Assembly (core_pivot, zeroed rest pose)
    const guruPos = evalLoop(0);
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, guruPos, {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-35, 35] }
    });

    const guruGeo = makeLatheProfile([
        [0, -L.rGuru * 0.96], [L.rGuru * 0.52, -L.rGuru * 0.92], [L.rGuru * 0.96, -L.rGuru * 0.48],
        [L.rGuru * 1.04, 0], [L.rGuru * 0.96, L.rGuru * 0.48], [L.rGuru * 0.52, L.rGuru * 0.92], [0, L.rGuru * 0.96]
    ], lodSeg(18, 12));
    const guruMesh = makeMesh('guru_focal_bead', guruGeo, matBead);
    guruMesh.rotation.z = -Math.PI * 0.5;
    corePivot.add(markNamedPart(guruMesh));
    guruGeo.dispose();

    const guruCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGuru * 0.72, 0], [L.rGuru * 0.78, 0.005 * S], [L.rGuru * 0.54, 0.011 * S], [0, 0.011 * S]
    ], lodSeg(14, 10)));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const gCap = makeMesh(`guru_cap_${tag}`, guruCapGeo, matMetal);
        gCap.position.set(sgn * L.rGuru * 0.86, 0, 0);
        gCap.rotation.z = -sgn * Math.PI * 0.5;
        corePivot.add(gCap);
    }
    guruCapGeo.dispose();

    const guruBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGuru * 0.98, -0.0045 * S], [L.rGuru * 1.10, -0.003 * S],
        [L.rGuru * 1.10, 0.003 * S], [L.rGuru * 0.98, 0.0045 * S]
    ], lodSeg(18, 12)));
    const guruBand = makeMesh('guru_equator_band', guruBandGeo, matMetal);
    guruBand.rotation.z = -Math.PI * 0.5;
    corePivot.add(guruBand);
    guruBandGeo.dispose();

    const bossR = L.rGuru * 0.54;
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [bossR * 1.08, 0], [bossR, 0.006 * S], [0, 0.006 * S]
    ], lodSeg(16, 10)));
    const guruBoss = makeMesh('guru_seal_boss', bossGeo, matMetal);
    guruBoss.position.set(0, L.rGuru * 0.94, 0);
    corePivot.add(guruBoss);
    bossGeo.dispose();

    mountSurfaceDecal('guru_seal_decal', guruBoss, matSealDecal, [bossR * 1.72, bossR * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: corePivot
    });

    // 5. Optional Front Silk Tassel Assembly (tassel_pivot -> tassel_1..3_bone)
    if (hasTassel) {
        const tasselPivot = mountPivotAtLocal('tassel_pivot', corePivot, [0, -L.rGuru * 0.14, L.rGuru * 0.90], {
            role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 30], y: [-35, 35], z: [-25, 25] }
        });

        const knotGeo = makeLatheProfile([
            [0, -0.006 * S], [0.011 * S, -0.004 * S], [0.014 * S, 0.006 * S],
            [0.012 * S, 0.016 * S], [0, 0.018 * S]
        ], lodSeg(12, 8));
        const knotMesh = makeMesh('tassel_silk_knot', knotGeo, matCord);
        knotMesh.rotation.x = Math.PI * 0.5;
        tasselPivot.add(markNamedPart(knotMesh));
        knotGeo.dispose();

        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.014 * S], [0.012 * S, 0.014 * S], [0.017 * S, 0.026 * S],
            [0.019 * S, 0.036 * S], [0.013 * S, 0.036 * S], [0, 0.024 * S]
        ], lodSeg(14, 10)));
        const bellMesh = makeMesh('tassel_brass_bell', bellGeo, matMetal);
        bellMesh.rotation.x = Math.PI * 0.5;
        tasselPivot.add(markNamedPart(bellMesh));
        bellGeo.dispose();

        const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.011 * S], [0.011 * S, 0], [0, 0.011 * S]
        ], 8)));
        const charmGem = makeMesh('tassel_charm_gem', charmGemGeo, matGem);
        charmGem.position.set(0, 0.004 * S, 0.006 * S);
        tasselPivot.add(charmGem);
        charmGemGeo.dispose();

        const restFloorLocalY = -L.rGuru * 0.86 + L.rTasselTip * 0.72;
        const tasselPts = [
            [0, 0, 0.028 * S],
            [0.004 * S, restFloorLocalY * 0.42, 0.028 * S + L.tasselLen * 0.34],
            [0.011 * S, restFloorLocalY * 0.85, 0.028 * S + L.tasselLen * 0.68],
            [0.018 * S, restFloorLocalY, 0.028 * S + L.tasselLen]
        ];
        const tasselRadii = [L.rTasselBase * 0.85, L.rTasselBase * 1.15, L.rTasselTip * 0.88, L.rTasselTip];
        const tasselRig = makeSkinnedTube('tassel_silk_skirt', tasselPts, tasselRadii, matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
            tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(12, 8), normalHint: [0, 1, 0]
        });
        markNamedPart(tasselRig.mesh);

        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const sidePts = [
                [sgn * 0.008 * S, -0.002 * S, 0.030 * S],
                [sgn * 0.018 * S, restFloorLocalY * 0.55, 0.030 * S + L.tasselLen * 0.45],
                [sgn * 0.024 * S + 0.006 * S, restFloorLocalY * 0.95, 0.030 * S + L.tasselLen * 0.84]
            ];
            const strandGeo = makeTaperedTube(sidePts, [0.0045 * S, 0.0055 * S, 0.0042 * S], lodSeg(10, 6), 6);
            tasselPivot.add(makeMesh(`tassel_side_strand_${sideTag}`, strandGeo, matCord));
            strandGeo.dispose();
        }
    }

    // 6. Back Ornate Brass Barrel Clasp (back_34 focal detail at t = 0.5)
    const claspPos = evalLoop(0.5);
    const claspTan = evalTangent(0.5);

    const claspGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.claspLen * 0.5], [L.rClasp * 0.76, -L.claspLen * 0.5],
        [L.rClasp, -L.claspLen * 0.32], [L.rClasp * 1.08, -L.claspLen * 0.08],
        [L.rClasp * 0.96, 0], [L.rClasp * 1.08, L.claspLen * 0.08],
        [L.rClasp, L.claspLen * 0.32], [L.rClasp * 0.76, L.claspLen * 0.5], [0, L.claspLen * 0.5]
    ], lodSeg(14, 10)));
    const claspMesh = makeMesh('clasp_barrel_body', claspGeo, matMetal);
    claspMesh.position.set(claspPos[0], claspPos[1], claspPos[2]);
    claspMesh.quaternion.setFromUnitVectors(upVec, claspTan);
    animGroup.add(markNamedPart(claspMesh));
    claspGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S], [L.rCord * 1.35, -0.006 * S], [L.rClasp * 0.84, 0.006 * S], [0, 0.006 * S]
    ], lodSeg(10, 8)));
    for (const [tag, pole] of [['l', 1], ['r', -1]]) {
        const fer = makeMesh(`clasp_ferrule_${tag}`, ferruleGeo, matMetal);
        fer.position.set(
            claspPos[0] + claspTan.x * pole * (L.claspLen * 0.5 + 0.003 * S),
            claspPos[1] + claspTan.y * pole * (L.claspLen * 0.5 + 0.003 * S),
            claspPos[2] + claspTan.z * pole * (L.claspLen * 0.5 + 0.003 * S)
        );
        fer.quaternion.setFromUnitVectors(upVec, claspTan);
        if (pole > 0) fer.rotateZ(Math.PI);
        animGroup.add(fer);
    }
    ferruleGeo.dispose();

    const claspRingPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        claspRingPts.push([
            claspPos[0] + Math.cos(a) * 0.011 * S,
            claspPos[1] + 0.004 * S,
            claspPos[2] - L.rClasp - 0.006 * S + Math.sin(a) * 0.011 * S
        ]);
    }
    const claspRingGeo = makeTaperedTube(claspRingPts, 0.0028 * S, 14, 6, { closed: true });
    animGroup.add(makeMesh('clasp_safety_ring', claspRingGeo, matMetal));
    claspRingGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.rGuru * 0.8, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bead_string_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}