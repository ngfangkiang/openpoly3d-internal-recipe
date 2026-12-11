// Asset: armadillo | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Armored banded armadillo with articulated carapace bands, digging claws, and unified quadruped rig.
export const meta = {
    id: 'armadillo',
    name: 'Armored Banded Armadillo',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wildlife_creature', 'armored_carapace', 'digging_claws'],
    sceneTags: ['armadillo', 'wildlife', 'desert', 'armored', 'quadruped', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_terracotta', options: ['desert_terracotta', 'slate_nineband', 'golden_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.62, max: 0.84, step: 0.04 },
        armorBands: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        armorTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Desert Armadillo', values: { colorway: 'desert_terracotta', accentColor: '', bodyLength: 0.72, armorBands: 5, armorTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Three-Band Pup', values: { colorway: 'golden_sand', accentColor: '', bodyLength: 0.62, armorBands: 3, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Giant Explorer', values: { colorway: 'slate_nineband', accentColor: '', bodyLength: 0.84, armorBands: 7, armorTier: 2, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Dusk Forager', values: { colorway: 'slate_nineband', accentColor: '#00E5FF', bodyLength: 0.74, armorBands: 5, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Golden Six-Band', values: { colorway: 'golden_sand', accentColor: '#FF9E2C', bodyLength: 0.78, armorBands: 6, armorTier: 0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['desert_cactus_cluster', 'red_rock_boulder', 'desert_burrow_mound', 'arid_scrub_bush'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedSaddlePad,
        makeCurvedPatch, makeSkinnedLimb, makeSculptedPawOrHoof, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeRoundedBox, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_terracotta', 'slate_nineband', 'golden_sand'], 'desert_terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.62, 0.84, 0.72);
    const armorBands = clampInt(options.armorBands, 3, 7, 5);
    const armorTier = clampInt(options.armorTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, armorBands, armorTier, nightMode, scale: S });

    const PALETTES = {
        desert_terracotta: { shell: '#A87454', band: '#6F4934', skin: '#D9A689', belly: '#F2DEC8', claw: '#E6D8C3', leather: '#5A3A22', brass: '#D4A24C', glow: '#FF9E2C' },
        slate_nineband: { shell: '#6E747E', band: '#454B54', skin: '#B59B8C', belly: '#E5D8CC', claw: '#D4CEC3', leather: '#4B362A', brass: '#C8A458', glow: '#00E5FF' },
        golden_sand: { shell: '#C99E62', band: '#8C6639', skin: '#E5BA96', belly: '#FFF2DC', claw: '#EFE2C6', leather: '#6B4628', brass: '#E0AE4C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.21 * S,
        chestRy: 0.19 * S,
        hipY: 0.24 * S,
        frontZ: bodyLength * 0.28 * S,
        rearZ: -bodyLength * 0.28 * S,
        headLen: 0.29 * S,
        craniumW: 0.16 * S,
        craniumH: 0.145 * S,
        snoutW: 0.068 * S,
        snoutH: 0.064 * S,
        neckH: 0.052 * S,
        neckFwd: 0.11 * S,
        tailLen: 0.46 * S,
        armorBands,
        armorTier
    });

    const matShell = makeMat('mat_arma_shell', 'primary_surface', { color: pal.shell, roughness: 0.52, metalness: 0.06, microKind: 'scales', aoMode: 'warm' });
    const matBand = makeMat('mat_arma_band', 'secondary_trim', { color: pal.band, roughness: 0.62, metalness: 0.05, microKind: 'horn_bone', aoMode: 'warm' });
    const matSkin = makeMat('mat_arma_skin', 'organic_skin', { color: pal.skin, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matBelly = makeMat('mat_arma_belly', 'organic_skin', { color: pal.belly, roughness: 0.54, metalness: 0.02, aoMode: 'warm' });
    const matClaw = makeMat('mat_arma_claw', 'stone_mineral', { color: pal.claw, roughness: 0.36, metalness: 0.04, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_arma_leather', 'cloth_accent', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_arma_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_arma_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalMat = makeCanvasDecal('mat_arma_medallion', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.band;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = pal.claw;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = pal.shell;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.46, cy + Math.sin(a) * r * 0.46, r * 0.16, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = pal.claw;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2); ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arma_shell) matByName.mat_arma_shell.color.set(p.shell);
        if (matByName.mat_arma_band) matByName.mat_arma_band.color.set(p.band);
        if (matByName.mat_arma_skin) matByName.mat_arma_skin.color.set(p.skin);
        if (matByName.mat_arma_belly) matByName.mat_arma_belly.color.set(p.belly);
        if (matByName.mat_arma_claw) matByName.mat_arma_claw.color.set(p.claw);
        if (matByName.mat_arma_leather) matByName.mat_arma_leather.color.set(p.leather);
        if (matByName.mat_arma_brass) matByName.mat_arma_brass.color.set(p.brass);
        if (matByName.mat_arma_glow) {
            matByName.mat_arma_glow.color.set(g);
            setDayEmissive(matByName.mat_arma_glow, g, 0.18);
            setNightEmissive(matByName.mat_arma_glow, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.96, 0.94, 0.032 * S, {
        dorsalRidge: 0.02, sternalKeel: 0.0, bellyFlat: 0.12
    });
    const torsoMesh = markNamedPart(makeMesh('arma_torso', torsoSpec.makeTorsoGeo(), matSkin));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.64, 0.010 * S, 1 / (sMid.rx * 1.05), 0, { segX: 6, segY: 3, oval: 0.86 });
    const bellyPatch = makeMesh('arma_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.004 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const shieldFrontGeo = makeConformedSaddlePad(torsoSpec, L.halfL * 0.34, L.halfL * 0.84, {
        segZ: 7, segA: 18, spanAngleDeg: 196, thickness: 0.016 * S, clearance: 0.008 * S
    });
    const shieldFront = markNamedPart(makeMesh('arma_shield_front', shieldFrontGeo, matShell));
    bodyPivot.add(shieldFront);
    shieldFrontGeo.dispose();

    const shieldRearGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.84, -L.halfL * 0.34, {
        segZ: 7, segA: 18, spanAngleDeg: 198, thickness: 0.016 * S, clearance: 0.008 * S
    });
    const shieldRear = markNamedPart(makeMesh('arma_shield_rear', shieldRearGeo, matShell));
    bodyPivot.add(shieldRear);
    shieldRearGeo.dispose();

    const bandSpanZ = L.halfL * 0.66;
    const bandStep = bandSpanZ / L.armorBands;
    const studGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.25 });
    const skirtGeo = makeRoundedBox(0.018 * S, 0.026 * S, bandStep * 0.82, 0.006 * S, 1, 2.3);
    for (let i = 0; i < L.armorBands; i++) {
        const z0 = -bandSpanZ * 0.5 + i * bandStep + 0.004 * S;
        const z1 = z0 + bandStep - 0.008 * S;
        const zC = (z0 + z1) * 0.5;
        const isAlt = i % 2 === 1;
        const clearVal = (0.014 + (isAlt ? 0.0045 : 0.0)) * S;
        const bandGeo = makeConformedSaddlePad(torsoSpec, z0, z1, {
            segZ: 3, segA: 18, spanAngleDeg: 204, thickness: 0.014 * S, clearance: clearVal
        });
        bodyPivot.add(makeMesh(`arma_band_${i}`, bandGeo, isAlt ? matBand : matShell));
        bandGeo.dispose();

        if (L.armorTier >= 1) {
            const topFr = torsoSpec.evalSurfaceFrameAt(zC, 0, clearVal + 0.012 * S);
            const stud = makeMesh(`arma_spine_stud_${i}`, studGeo, matClaw);
            stud.position.set(...topFr.pos);
            bodyPivot.add(stud);
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const skFr = torsoSpec.evalSurfaceFrameAt(zC, sgn * Math.PI * 0.55, clearVal + 0.004 * S);
            const skirt = makeMesh(`arma_skirt_${i}_${side}`, skirtGeo, matBand);
            skirt.position.set(...skFr.pos);
            skirt.rotation.set(0, 0, -sgn * 0.16);
            bodyPivot.add(skirt);
        }
    }
    studGeo.dispose();
    skirtGeo.dispose();

    if (L.armorTier >= 1) {
        const bossGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.2, scaleY: 0.55, scaleZ: 1.3 });
        for (const [tag, zB, angDeg] of [
            ['f_l', L.halfL * 0.58, 36], ['f_r', L.halfL * 0.58, -36],
            ['r_l', -L.halfL * 0.58, 38], ['r_r', -L.halfL * 0.58, -38]
        ]) {
            const fr = torsoSpec.evalSurfaceFrameAt(zB, angDeg * Math.PI / 180, 0.020 * S);
            const boss = makeMesh(`arma_boss_${tag}`, bossGeo, matClaw);
            boss.position.set(...fr.pos);
            bodyPivot.add(boss);
        }
        bossGeo.dispose();

        const scarGeo = makeRoundedBox(0.012 * S, 0.010 * S, 0.088 * S, 0.004 * S, 1, 2.2);
        const scarFr = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.54, -0.78, 0.022 * S);
        const scar = makeMesh('arma_flank_scar_r', scarGeo, matBand);
        scar.position.set(...scarFr.pos);
        scar.rotation.set(0.18, -0.24, 0.42);
        bodyPivot.add(scar);
        scarGeo.dispose();

        mountSurfaceDecal('arma_rear_medallion', shieldRear, decalMat, [0.11 * S, 0.11 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
        });
    }

    if (L.armorTier >= 2) {
        const harnessPts = [];
        const harnessZ = L.halfL * 0.28;
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const pt = torsoSpec.evalSurfaceAt(harnessZ, a, 0.026 * S);
            harnessPts.push(pt);
        }
        const harnessGeo = makeTaperedTube(harnessPts, 0.013 * S, 24, 8, { closed: true, profile: 'strap' });
        bodyPivot.add(markNamedPart(makeMesh('arma_harness_strap', harnessGeo, matLeather)));
        harnessGeo.dispose();

        const charmFr = torsoSpec.evalSurfaceFrameAt(harnessZ, 1.38, 0.036 * S);
        const housingGeo = makeRoundedBox(0.026 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.4);
        const housing = makeMesh('arma_charm_housing_l', housingGeo, matBrass);
        housing.position.set(...charmFr.pos);
        housing.rotation.set(0, 0, -0.22);
        bodyPivot.add(housing);
        housingGeo.dispose();

        const coreGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.72, scaleY: 1.0, scaleZ: 1.0 });
        const charmCore = makeMesh('arma_charm_glow_l', coreGeo, matGlow, false);
        charmCore.position.set(charmFr.pos[0] + 0.010 * S, charmFr.pos[1], charmFr.pos[2]);
        bodyPivot.add(charmCore);
        coreGeo.dispose();

        const buckleGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.3);
        const buckleFr = torsoSpec.evalSurfaceFrameAt(harnessZ, 0, 0.032 * S);
        const buckle = makeMesh('arma_harness_buckle', buckleGeo, matBrass);
        buckle.position.set(...buckleFr.pos);
        bodyPivot.add(buckle);
        buckleGeo.dispose();
    }

    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.024 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matSkin, {
        scale: S, name: 'arma_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.105 * S, rMid: 0.088 * S, rTip: 0.070 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 2
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('arma_head', headGeo, matSkin));
    headOffset.add(headMesh);
    headGeo.dispose();

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matSkin, trim: matBand, horn: matClaw
    }, {
        faceHost: headOffset, archetypeRole: 'canine_fox', pupilShape: 'round',
        hasArticulatedJaw: true, jawOpenRatio: 0, fangPairs: 0
    });

    const headShieldGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.06, tEnd: 0.84, spanAngleDeg: 74,
        thickness: 0.011 * S, clearance: 0.009 * S,
        crestHeight: L.armorTier >= 1 ? 0.007 * S : 0.003 * S
    });
    headOffset.add(markNamedPart(makeMesh('arma_head_shield', headShieldGeo, matShell)));
    headShieldGeo.dispose();

    const earOuterGeo = makeBeveledExtrude(
        [[-0.024 * S, 0], [0.024 * S, 0], [0.028 * S, 0.064 * S], [0, 0.118 * S], [-0.028 * S, 0.064 * S]],
        0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S }
    );
    const earInnerGeo = makeBeveledExtrude(
        [[-0.014 * S, 0.012 * S], [0.014 * S, 0.012 * S], [0.016 * S, 0.056 * S], [0, 0.092 * S], [-0.016 * S, 0.056 * S]],
        0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.007 * S }
    );
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalCreatureHeadPoint(headSpec, 0.22, sgn * 46, -0.008 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headOffset, earBase, {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 22], z: [-25, 25] }
        });
        const tiltZ = side === 'l' ? 0.36 : -0.18;
        const tiltX = side === 'l' ? -0.12 : -0.22;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [tiltX, sgn * 0.20, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`arma_ear_outer_${side}`, earOuterGeo, matBand);
        earOuter.position.set(0, -0.012 * S, 0);
        const earInner = makeMesh(`arma_ear_inner_${side}`, earInnerGeo, matBelly);
        earInner.position.set(0, -0.010 * S, 0.006 * S);
        earOff.add(earOuter, earInner);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    const haunchGeo = makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.72, scaleY: 1.0, scaleZ: 1.15 });
    for (const [prefix, sLeg, zPos] of [['f', sFront, L.frontZ], ['r', sRear, L.rearZ]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pad = makeMesh(`arma_haunch_${prefix}${side}`, haunchGeo, matSkin);
            pad.position.set(sgn * (sLeg.rx * 0.74), sLeg.cy - sLeg.ry * 0.20, zPos);
            bodyPivot.add(pad);
            blendSeamNormals(pad, null, torsoMesh, null, 0.035 * S);
        }
    }
    haunchGeo.dispose();

    const deg = Math.PI / 180;
    const legPairLens = { f: 0.18 * S, r: 0.18 * S };
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.26;
        const totalDrop = Math.max(0.11 * S, (L.hipY + originY - 0.034 * S) / Math.max(0.6, cosSum));
        legPairLens[prefix] = totalDrop;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matSkin, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.052 * S, rJoint: 0.040 * S, rEnd: 0.032 * S, chubbyFlare: 0.18,
                profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.68), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'reptile_talon', {
                primary: matSkin, claw: matClaw, pad: matBand
            }, { scale: S * 0.78 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBand, {
        scale: S, style: 'terrestrial', name: 'arma_tail', zAttach: -L.halfL * 0.82,
        points: [
            [0, 0, 0],
            [0, -0.04 * S, -L.tailLen * 0.36],
            [0, -0.09 * S, -L.tailLen * 0.72],
            [0, -0.11 * S, -L.tailLen]
        ],
        radii: [0.054 * S, 0.040 * S, 0.026 * S, 0.013 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 26], y: [-35, 35] } });
    }

    const ringSpecs = [
        { bone: tailRes.bones[0], rOut: 0.058 * S, len: 0.042 * S, zOff: -0.055 * S, mat: matShell },
        { bone: tailRes.bones[0], rOut: 0.049 * S, len: 0.038 * S, zOff: -0.115 * S, mat: matBand },
        { bone: tailRes.bones[1], rOut: 0.041 * S, len: 0.036 * S, zOff: -0.045 * S, mat: matShell },
        { bone: tailRes.bones[1], rOut: 0.033 * S, len: 0.032 * S, zOff: -0.100 * S, mat: matBand }
    ];
    for (let i = 0; i < ringSpecs.length; i++) {
        const rs = ringSpecs[i];
        const rIn = rs.rOut * 0.65;
        const ringGeo = makeLatheProfile([
            [0, -rs.len * 0.5], [rIn, -rs.len * 0.5], [rs.rOut, -rs.len * 0.25],
            [rs.rOut, rs.len * 0.25], [rIn, rs.len * 0.5], [0, rs.len * 0.5]
        ], 12);
        const ring = makeMesh(`arma_tail_ring_${i}`, ringGeo, rs.mat);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, -0.014 * S, rs.zOff);
        rs.bone.add(ring);
        ringGeo.dispose();
    }

    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', faceRes?.jawPivot || headOffset, [0, -0.025 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, torsoSpec.evalSurfaceAt(0, Math.PI * 0.48, 0.032 * S), [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('saddlebag_r', bodyPivot, torsoSpec.evalSurfaceAt(0, -Math.PI * 0.48, 0.032 * S), [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_armadillo_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_armadillo_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}