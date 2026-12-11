// Asset: tortle_monk | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi martial arts tortle monk with sculpted back carapace, plastron, kasaya sash, prayer beads, hip gourd, and skinned tail.
export const meta = {
    id: 'tortle_monk',
    name: 'Tortle Monk',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'tortle', 'monk', 'martial_arts', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jade_temple', options: ['jade_temple', 'saffron_sage', 'twilight_lotus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.24, step: 0.04 },
        shellTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'bamboo_kasa', options: ['none', 'headband', 'bamboo_kasa'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jade Temple Monk', values: { colorway: 'jade_temple', accentColor: '', buildWidth: 1.12, shellTier: 2, headgearStyle: 'bamboo_kasa', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Disciple', values: { colorway: 'jade_temple', accentColor: '', buildWidth: 0.96, shellTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grandmaster Shell', values: { colorway: 'saffron_sage', accentColor: '', buildWidth: 1.24, shellTier: 3, headgearStyle: 'bamboo_kasa', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Twilight Ki State', values: { colorway: 'twilight_lotus', accentColor: '#00E5FF', buildWidth: 1.12, shellTier: 2, headgearStyle: 'headband', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wandering Ronin', values: { colorway: 'saffron_sage', accentColor: '#FF9E2C', buildWidth: 1.04, shellTier: 3, headgearStyle: 'headband', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['monk_bo_staff', 'jade_lotus_amulet', 'temple_incense_brazier', 'bamboo_dojo_pavilion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeSmoothBlob, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeBonePivot, mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jade_temple', 'saffron_sage', 'twilight_lotus'], 'jade_temple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.24, 1.12);
    const shellTier = clampInt(options.shellTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['none', 'headband', 'bamboo_kasa'], 'bamboo_kasa');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, shellTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        jade_temple: { skin: '#5E8C61', plastron: '#D8C398', shell: '#465A3C', robe: '#C95B2B', wrap: '#E6D9BE', wood: '#8B5A2B', metal: '#D4A24C', ki: '#38E4AE' },
        saffron_sage: { skin: '#6A8A56', plastron: '#E0C99E', shell: '#5C4430', robe: '#D98A2B', wrap: '#EFE2C6', wood: '#7A4E28', metal: '#E0B454', ki: '#FF9E2C' },
        twilight_lotus: { skin: '#486E68', plastron: '#C4C2AE', shell: '#2D3A46', robe: '#6E3B6B', wrap: '#D5D2DC', wood: '#5A4A42', metal: '#A8B6C6', ki: '#00E5FF' }
    };
    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.jade_temple;
    const kiHex = resolveHex(accentColor, pal.ki);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.10 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        shellRx: 0.21 * S * buildWidth,
        shellRy: 0.26 * S,
        shellDepth: 0.155 * S * (0.92 + shellTier * 0.06)
    });

    const matSkin = makeMat('mat_tortle_skin', 'organic_skin', { color: pal.skin, roughness: 0.48, metalness: 0.02, microKind: 'scales' });
    const matPlastron = makeMat('mat_tortle_plastron', 'primary_surface', { color: pal.plastron, roughness: 0.56, metalness: 0.03, microKind: 'horn_bone' });
    const matShell = makeMat('mat_tortle_shell', 'stone_mineral', { color: pal.shell, roughness: 0.64, metalness: 0.04, microKind: 'horn_bone' });
    const matRobe = makeMat('mat_monk_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matWrap = makeMat('mat_monk_wrap', 'secondary_trim', { color: pal.wrap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matWood = makeMat('mat_monk_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'woven_basket' });
    const matMetal = makeMat('mat_monk_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matBlush = makeMat('mat_tortle_blush', 'organic_skin', { color: '#E88B7A', roughness: 0.50, metalness: 0.0 });
    const matKi = makeMat('mat_monk_ki', 'emissive_core', {
        color: kiHex, roughness: 0.12, metalness: 0.10,
        emissive: kiHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: kiHex, dayEmissiveIntensity: 0.28,
        nightEmissive: kiHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matLotusDecal = makeCanvasDecal('mat_shell_lotus_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = kiHex;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.ellipse(0, -r * 0.48, r * 0.16, r * 0.34, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.20, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.38,
        dayEmissive: kiHex, dayEmissiveIntensity: 0.12,
        nightEmissive: kiHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jade_temple;
        const kHex = rHex(applied.accentColor, p.ki);
        if (matByName.mat_tortle_skin) matByName.mat_tortle_skin.color.set(p.skin);
        if (matByName.mat_tortle_plastron) matByName.mat_tortle_plastron.color.set(p.plastron);
        if (matByName.mat_tortle_shell) matByName.mat_tortle_shell.color.set(p.shell);
        if (matByName.mat_monk_robe) matByName.mat_monk_robe.color.set(p.robe);
        if (matByName.mat_monk_wrap) matByName.mat_monk_wrap.color.set(p.wrap);
        if (matByName.mat_monk_wood) matByName.mat_monk_wood.color.set(p.wood);
        if (matByName.mat_monk_metal) matByName.mat_monk_metal.color.set(p.metal);
        if (matByName.mat_monk_ki) {
            matByName.mat_monk_ki.color.set(kHex);
            setDayEmissive(matByName.mat_monk_ki, kHex, 0.28);
            setNightEmissive(matByName.mat_monk_ki, kHex, 1.4);
        }
        if (matByName.mat_shell_lotus_decal) {
            setDayEmissive(matByName.mat_shell_lotus_decal, kHex, 0.12);
            setNightEmissive(matByName.mat_shell_lotus_decal, kHex, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('tortle_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const plastronGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.90, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S });
    const plastronMesh = markNamedPart(makeMesh('tortle_plastron', plastronGeo, matPlastron));
    plastronMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(plastronMesh);
    plastronGeo.dispose();

    for (const [idx, ribFrac] of [0.34, 0.60].entries()) {
        const ribY = L.torsoH * ribFrac;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.011 * S, ribY + 0.011 * S, { isTrimBand: true, thickness: 0.011 * S });
        const ribMesh = markNamedPart(makeMesh(`plastron_rib_${idx + 1}`, ribGeo, matShell));
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.88, {
        clearance: 0.016 * S, thickness: 0.016 * S, openFrontDeg: 118, lapelFlare: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('monk_robe_wrap', robeGeo, matRobe)));
    robeGeo.dispose();

    const sashGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.92, 0.02 * S],
        [-L.torsoW * 0.42, 0.12 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.020 * S, strapWidth: 0.072 * S, strapThick: 0.016 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('kasaya_sash', sashGeo, matRobe)));
    sashGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.42, 0.012 * S);
    const sashClasp = makeMesh('kasaya_brass_ring', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 16), matMetal);
    sashClasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
    sashClasp.rotation.set(0.18, 0.42, 0);
    trunk.torsoPivot.add(sashClasp);

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('monk_obi_belt', beltGeo, matWrap)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleMesh = makeMesh('obi_brass_buckle', makeRoundedBox(0.068 * S, 0.058 * S, 0.024 * S, 0.010 * S, 2, 2.5), matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);

    const beltGem = makeMesh('obi_ki_gem', makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleZ: 0.65 }), matKi, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(beltGem);

    const rBead = 0.021 * S;
    for (let i = 0; i < 11; i++) {
        const ang = -1.25 + (i / 10) * 2.50;
        const beadY = L.torsoH * (0.86 - 0.18 * Math.cos(ang * 0.85));
        const bPos = torsoSpec.evalOuterSurfaceAt(beadY, ang, 0.016 * S);
        const isCenter = i === 5;
        const beadMat = isCenter ? matKi : (i % 2 === 0 ? matWood : matMetal);
        const beadGeo = makeSmoothBlob(isCenter ? rBead * 1.28 : rBead, { wSeg: 10, hSeg: 8, amp: 0.04, seed: i + 3 });
        const beadMesh = makeMesh(`prayer_bead_${i + 1}`, beadGeo, beadMat, !isCenter);
        beadMesh.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(beadMesh);
        beadGeo.dispose();
    }

    const gourdPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.58, 0.032 * S);
    const gourdProfile = [
        [0, -0.072 * S], [0.036 * S, -0.068 * S], [0.052 * S, -0.036 * S],
        [0.038 * S, -0.004 * S], [0.022 * S, 0.012 * S], [0.034 * S, 0.038 * S],
        [0.024 * S, 0.064 * S], [0.014 * S, 0.078 * S], [0, 0.080 * S]
    ];
    const gourdGeo = makeLatheProfile(gourdProfile, 14);
    const gourdMesh = markNamedPart(makeMesh('hip_ki_gourd', gourdGeo, matWood));
    gourdMesh.position.set(gourdPos[0], gourdPos[1] - 0.02 * S, gourdPos[2]);
    gourdMesh.rotation.set(0.14, 0, -0.26);
    trunk.torsoPivot.add(gourdMesh);
    gourdGeo.dispose();

    const gourdCork = makeMesh('gourd_cork', makeRoundedBox(0.022 * S, 0.020 * S, 0.022 * S, 0.006 * S, 2, 2.4), matPlastron);
    gourdCork.position.set(0, 0.084 * S, 0);
    gourdMesh.add(gourdCork);

    const gourdBand = makeMesh('gourd_waist_band', new THREE.TorusGeometry(0.025 * S, 0.005 * S, 6, 14), matMetal);
    gourdBand.rotation.x = Math.PI * 0.5;
    gourdBand.position.set(0, 0.012 * S, 0);
    gourdMesh.add(gourdBand);

    const shellCenterY = trunk.toUpperTorsoY(L.torsoH * 0.48);
    const shellAnchorZ = -L.torsoD * 0.40;
    const domePairs = [
        [0, 0], [0.96, 0.02], [1.0, 0.14], [0.94, 0.34], [0.80, 0.60],
        [0.56, 0.84], [0.28, 0.96], [0, 1.0]
    ];
    const carapaceGeo = bakeConvexEdgeHighlight(
        makeLatheProfile(domePairs, 20, [L.shellRx, L.shellDepth, L.shellRy]),
        0.10
    );
    const carapaceMesh = markNamedPart(makeMesh('tortle_carapace', carapaceGeo, matShell));
    carapaceMesh.rotation.x = -Math.PI * 0.5;
    carapaceMesh.position.set(0, shellCenterY, shellAnchorZ);
    trunk.upperTorsoHost.add(carapaceMesh);
    carapaceGeo.dispose();

    const rimPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        rimPts.push([Math.cos(a) * L.shellRx * 0.99, shellCenterY + Math.sin(a) * L.shellRy * 0.99, shellAnchorZ - 0.024 * S]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.024 * S, 24, 8, { closed: true, profile: 'round' });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('carapace_rim', rimGeo, matPlastron)));
    rimGeo.dispose();

    for (const [idx, fracY] of [-0.46, 0.0, 0.46].entries()) {
        const zElev = Math.sqrt(Math.max(0.15, 1 - fracY * fracY * 0.85)) * L.shellDepth;
        const scuteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S * buildWidth, 0.115 * S, 0.036 * S, 0.014 * S, 2, 2.3), 0.14);
        const scuteMesh = makeMesh(`carapace_scute_mid_${idx + 1}`, scuteGeo, matShell);
        scuteMesh.position.set(0, shellCenterY + fracY * L.shellRy * 0.72, shellAnchorZ - zElev + 0.008 * S);
        scuteMesh.rotation.x = -fracY * 0.45;
        trunk.upperTorsoHost.add(scuteMesh);
        scuteGeo.dispose();
    }

    if (shellTier >= 2) {
        for (const sgn of [-1, 1]) {
            for (const [idx, fracY] of [-0.36, 0.04, 0.42].entries()) {
                const latX = sgn * L.shellRx * 0.56;
                const latY = shellCenterY + fracY * L.shellRy * 0.68;
                const latZ = shellAnchorZ - L.shellDepth * 0.68;
                const latGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.092 * S, 0.030 * S, 0.012 * S, 2, 2.4), 0.12);
                const latMesh = makeMesh(`carapace_scute_${sgn > 0 ? 'l' : 'r'}_${idx + 1}`, latGeo, matShell);
                latMesh.position.set(latX, latY, latZ);
                latMesh.rotation.set(-fracY * 0.35, -sgn * 0.48, 0);
                trunk.upperTorsoHost.add(latMesh);
                latGeo.dispose();
            }
        }
        const rStud = 0.013 * S;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const stud = makeMesh(`carapace_rim_stud_${i + 1}`, makeSmoothBlob(rStud, { wSeg: 8, hSeg: 6, amp: 0.03 }), matMetal);
            stud.position.set(Math.cos(a) * L.shellRx * 0.99, shellCenterY + Math.sin(a) * L.shellRy * 0.99, shellAnchorZ - 0.044 * S);
            trunk.upperTorsoHost.add(stud);
        }
    }

    if (shellTier >= 3) {
        const crestGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.028 * S, 0.012 * S, 2, 2.5);
        const crestMesh = markNamedPart(makeMesh('carapace_brass_crest', crestGeo, matMetal));
        crestMesh.position.set(0, shellCenterY + 0.01 * S, shellAnchorZ - L.shellDepth - 0.002 * S);
        crestMesh.rotation.z = Math.PI * 0.25;
        trunk.upperTorsoHost.add(crestMesh);
        crestGeo.dispose();

        const crestOrb = makeMesh('carapace_ki_orb', makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.03 }), matKi, false);
        crestOrb.position.set(0, shellCenterY + 0.01 * S, shellAnchorZ - L.shellDepth - 0.016 * S);
        trunk.upperTorsoHost.add(crestOrb);
    }

    mountSurfaceDecal('shell_lotus_emblem', carapaceMesh, matLotusDecal, [0.14 * S, 0.14 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto',
        offsetUV: [0, 0.03 * S], parent: trunk.upperTorsoHost
    });

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.01 * S, -L.torsoD * 0.44], {
        role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 25], y: [-35, 35] }
    });
    const tailRig = makeSkinnedTube(
        'tortle_tail',
        [[0, 0.01 * S, 0.02 * S], [0, -0.01 * S, -0.07 * S], [0, -0.02 * S, -0.15 * S]],
        [0.036 * S, 0.024 * S, 0.009 * S],
        matSkin,
        { boneCount: 2, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 10, radialSeg: 8 }
    );
    for (const b of tailRig.bones) {
        registerJoint(b, { role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-30, 30] } });
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.066 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    for (const [idx, foldY] of [0.0, 0.028].entries()) {
        const foldMesh = makeMesh(`neck_fold_${idx + 1}`, new THREE.TorusGeometry((0.062 - idx * 0.004) * S, 0.012 * S, 7, 14), matSkin);
        foldMesh.rotation.x = Math.PI * 0.5;
        foldMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + foldY * S), 0.004 * S);
        trunk.upperTorsoHost.add(foldMesh);
    }

    const headMesh = markNamedPart(makeMesh('tortle_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: kiHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushPos = evalVinylHeadPoint(L.headH, sgn * 30, -14, -0.002 * S);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleY: 0.58, scaleZ: 0.35 }), matBlush, false);
        blush.position.set(blushPos[0], L.headH * 0.46 + blushPos[1], blushPos[2]);
        blush.rotation.y = sgn * 0.46;
        trunk.headPivot.add(blush);

        const browPos = evalVinylHeadPoint(L.headH, sgn * 21, 14, 0.006 * S);
        const brow = makeMesh(`monk_brow_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.056 * S, 0.016 * S, 0.018 * S, 0.006 * S, 2, 2.4), matWrap);
        brow.position.set(browPos[0], L.headH * 0.46 + browPos[1], browPos[2]);
        brow.rotation.set(0.08, sgn * 0.32, sgn * 0.12);
        trunk.headPivot.add(brow);
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'bamboo_kasa') {
        const kasaHost = makeOffsetGroup(trunk.headPivot, 'bamboo_kasa_offset', { rot: [-0.04, 0, -0.05], pos: [0, L.headH * 0.84, -0.008 * S] });
        const kasaProfile = [
            [0, 0.165 * S], [0.055 * S, 0.155 * S], [0.14 * S, 0.115 * S],
            [0.25 * S, 0.052 * S], [0.345 * S, 0.004 * S], [0.358 * S, -0.008 * S],
            [0.335 * S, -0.016 * S], [0.22 * S, 0.028 * S], [0.11 * S, 0.082 * S], [0, 0.110 * S]
        ];
        const kasaGeo = bakeConvexEdgeHighlight(makeLatheProfile(kasaProfile, 24), 0.08);
        kasaHost.add(markNamedPart(makeMesh('bamboo_kasa_hat', kasaGeo, matWood)));
        kasaGeo.dispose();

        const finialGeo = makeLatheProfile([[0, 0], [0.030 * S, 0.008 * S], [0.018 * S, 0.036 * S], [0, 0.052 * S]], 12);
        const finial = makeMesh('kasa_brass_finial', finialGeo, matMetal);
        finial.position.set(0, 0.158 * S, 0);
        kasaHost.add(finial);
        finialGeo.dispose();

        const rimRing = makeMesh('kasa_rim_trim', new THREE.TorusGeometry(0.348 * S, 0.009 * S, 7, 24), matRobe);
        rimRing.rotation.x = Math.PI * 0.5;
        rimRing.position.set(0, -0.006 * S, 0);
        kasaHost.add(rimRing);
    } else if (headgearStyle === 'headband') {
        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.008 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.019 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.4 });
        trunk.headPivot.add(markNamedPart(makeMesh('monk_headband', bandGeo, matRobe)));
        bandGeo.dispose();

        const knotPos = evalVinylHeadPoint(L.headH, 162, 24, 0.016 * S);
        const knot = makeMesh('headband_knot', makeRoundedBox(0.036 * S, 0.032 * S, 0.026 * S, 0.009 * S, 2, 2.4), matRobe);
        knot.position.set(knotPos[0], L.headH * 0.46 + knotPos[1], knotPos[2]);
        trunk.headPivot.add(knot);

        for (const [idx, spread] of [-0.035, 0.045].entries()) {
            const tailPts = [
                [knotPos[0], L.headH * 0.46 + knotPos[1], knotPos[2]],
                [knotPos[0] + spread * S, L.headH * 0.46 + knotPos[1] - 0.07 * S, knotPos[2] - 0.04 * S],
                [knotPos[0] + spread * 1.9 * S, L.headH * 0.46 + knotPos[1] - 0.16 * S, knotPos[2] - 0.06 * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.014 * S, 0.016 * S, 0.011 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
            trunk.headPivot.add(makeMesh(`headband_tail_${idx + 1}`, tailGeo, matRobe));
            tailGeo.dispose();
        }
    } else {
        for (const [idx, elev] of [56, 74, 90].entries()) {
            const cPos = evalVinylHeadPoint(L.headH, 180, elev, 0.003 * S);
            const crest = makeMesh(`crown_scute_${idx + 1}`, makeRoundedBox(0.036 * S, 0.022 * S, 0.040 * S, 0.008 * S, 2, 2.4), matShell);
            crest.position.set(cPos[0], L.headH * 0.46 + cPos[1], cPos[2]);
            trunk.headPivot.add(crest);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.05, yEndFrac: 0.48, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.016 * S });
        arm.upperAttachFrame.add(makeMesh(`monk_sleeve_${side}`, sleeveGeo, matRobe));
        sleeveGeo.dispose();

        const wrapGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`arm_wrap_${side}`, wrapGeo, matWrap));
        wrapGeo.dispose();

        const wristRing = makeMesh(`wrist_ring_${side}`, new THREE.TorusGeometry(0.052 * S, 0.007 * S, 7, 14), matMetal);
        wristRing.rotation.x = Math.PI * 0.5;
        wristRing.position.set(0, -L.lowerArmLen * 0.82, 0);
        arm.lowerAttachFrame.add(wristRing);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (shellTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.115 * S * (0.86 + shellTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.75 }), 0.12);
            const pMesh = makeMesh(`shoulder_guard_${side}`, pGeo, shellTier === 3 ? matMetal : matWood);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const trouserGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.90, clearance: 0.018 * S, flareTop: 0.010 * S, flareBot: 0.022 * S });
        leg.upperAttachFrame.add(makeMesh(`monk_trouser_${side}`, trouserGeo, matRobe));
        trouserGeo.dispose();

        const shinWrapGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.78, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, shinWrapGeo, matWrap));
        shinWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matWrap, sole: matWood, hardware: matMetal }, {
            leg, soleH: L.soleH, bootH: 0.075 * S, hasToeCap: false, hasBuckle: true, scale: S
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.42 + L.shellDepth)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: shellTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD + L.shellDepth }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.48, 0.06 * S, 0.04 * S], [0, 0, 0], {
        accepts: ['pickup', 'tome']
    });
    addAutoCollider(animGroup, { name: 'col_tortle_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}