// Asset: deadeye | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl chibi gunslinger sharpshooter with asymmetric targeting monocle, bandolier, quick-draw holster, and rangefinder pack.
export const meta = {
    id: 'deadeye',
    name: 'Deadeye Gunslinger',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'gunslinger', 'ranger', 'sharpshooter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frontier_outlaw', options: ['frontier_outlaw', 'crimson_bounty', 'midnight_sniper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'wide_brim', options: ['wide_brim', 'ranger_hood', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frontier Outlaw', values: { colorway: 'frontier_outlaw', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'wide_brim', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Unmasked Scout', values: { colorway: 'frontier_outlaw', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Armored Bounty Hunter', values: { colorway: 'crimson_bounty', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'wide_brim', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Sniper', values: { colorway: 'midnight_sniper', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'ranger_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Marshal', values: { colorway: 'crimson_bounty', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'wide_brim', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['deadeye_revolver', 'outlaw_wide_brim_hat', 'brass_ammo_bandolier', 'frontier_bounty_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, makeHoodShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frontier_outlaw', 'crimson_bounty', 'midnight_sniper'], 'frontier_outlaw');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['wide_brim', 'ranger_hood', 'none'], 'wide_brim');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        frontier_outlaw: {
            coat: '#6E4726', shirt: '#D8C7AE', scarf: '#C93B4B', leather: '#472E1B',
            trousers: '#3A414A', brass: '#D4A24C', steel: '#8B96A4', skin: '#F4C6A8', hair: '#3B2820', optic: '#FF9E2C'
        },
        crimson_bounty: {
            coat: '#7E2B36', shirt: '#E5D9C8', scarf: '#D4A24C', leather: '#3B251B',
            trousers: '#2E333B', brass: '#E2B456', steel: '#A8B4C2', skin: '#F2C1A0', hair: '#262A34', optic: '#FF3B6B'
        },
        midnight_sniper: {
            coat: '#2A3446', shirt: '#525C6E', scarf: '#2F6FD6', leather: '#202632',
            trousers: '#1E232D', brass: '#B8C4D0', steel: '#6E7A8A', skin: '#EBC0A4', hair: '#232732', optic: '#00E5FF'
        }
    };
    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.frontier_outlaw;
    const opticHex = resolveHex(accentColor, pal.optic);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_deadeye_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_deadeye_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matCoat = makeMat('mat_deadeye_coat', 'primary_surface', { color: pal.coat, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matShirt = makeMat('mat_deadeye_shirt', 'cloth_accent', { color: pal.shirt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_deadeye_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_deadeye_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matTrousers = makeMat('mat_deadeye_trousers', 'secondary_trim', { color: pal.trousers, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_deadeye_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matSteel = makeMat('mat_deadeye_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matHair = makeMat('mat_deadeye_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matOptic = makeMat('mat_deadeye_optic', 'emissive_core', {
        color: opticHex, roughness: 0.12, metalness: 0.12,
        emissive: opticHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: opticHex, dayEmissiveIntensity: 0.35, nightEmissive: opticHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalReticle = makeCanvasDecal('decal_deadeye_reticle', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#2A231E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = opticHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.48, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.25, cy + Math.sin(a) * r * 0.25);
            ctx.lineTo(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78);
            ctx.stroke();
        }
        ctx.fillStyle = opticHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.2 });

    const decalCompass = makeCanvasDecal('decal_deadeye_compass', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#1E242E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = opticHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.65);
        ctx.lineTo(cx + r * 0.16, cy);
        ctx.lineTo(cx, cy + r * 0.18);
        ctx.lineTo(cx - r * 0.16, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(w * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('N', cx, cy - r * 0.66, w * 0.32);
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frontier_outlaw;
        const oHex = rHex(applied.accentColor, p.optic);
        if (matByName.mat_deadeye_coat) matByName.mat_deadeye_coat.color.set(p.coat);
        if (matByName.mat_deadeye_shirt) matByName.mat_deadeye_shirt.color.set(p.shirt);
        if (matByName.mat_deadeye_scarf) matByName.mat_deadeye_scarf.color.set(p.scarf);
        if (matByName.mat_deadeye_leather) matByName.mat_deadeye_leather.color.set(p.leather);
        if (matByName.mat_deadeye_trousers) matByName.mat_deadeye_trousers.color.set(p.trousers);
        if (matByName.mat_deadeye_brass) matByName.mat_deadeye_brass.color.set(p.brass);
        if (matByName.mat_deadeye_steel) matByName.mat_deadeye_steel.color.set(p.steel);
        if (matByName.mat_deadeye_optic) {
            matByName.mat_deadeye_optic.color.set(oHex);
            setDayEmissive(matByName.mat_deadeye_optic, oHex, 0.35);
            setNightEmissive(matByName.mat_deadeye_optic, oHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrousers);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.017 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('deadeye_vest', vestGeo, matCoat)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.138 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('deadeye_gunbelt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.096 * S, 0, 0.003 * S);
    const buckleFrameGeo = makeRoundedBox(0.064 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass, false);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleCoreGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const buckleCore = makeMesh('belt_buckle_core', buckleCoreGeo, matOptic, false);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(buckleCore);
    buckleCoreGeo.dispose();

    const rShell = 0.009 * S;
    const shellGeo = new THREE.CylinderGeometry(rShell * 0.85, rShell, 0.042 * S, 8);
    for (const [idx, angDeg] of [-38, -22, 22, 38].entries()) {
        const sp = torsoSpec.evalOuterSurfaceAt(0.096 * S, (angDeg * Math.PI) / 180, 0.006 * S);
        const shell = makeMesh(`belt_ammo_${idx + 1}`, shellGeo, matBrass, false);
        shell.position.set(sp[0], sp[1], sp[2]);
        trunk.torsoPivot.add(shell);
    }

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.40, 0.11 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.044 * S, strapThick: 0.011 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const u = 0.26 + i * 0.16;
        const yS = (0.11 + u * (L.torsoH * 0.90 - 0.11)) * 1.0;
        const angRad = ((-28 + u * 56) * Math.PI) / 180;
        const p = torsoSpec.evalOuterSurfaceAt(yS, angRad, 0.022 * S);
        const cShell = makeMesh(`bandolier_shell_${i + 1}`, shellGeo, matBrass, false);
        cShell.position.set(p[0], p[1], p[2]);
        cShell.rotation.set(0.12, angRad, -0.58);
        trunk.torsoPivot.add(cShell);
    }
    shellGeo.dispose();

    const satchelAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0.032 * S);
    const satchelHostY = trunk.toUpperTorsoY(satchelAnchor[1]);
    const satchelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.15 * S, 0.075 * S, 0.018 * S, 2, 2.4), 0.10);
    const satchelMesh = markNamedPart(makeMesh('back_rangefinder_pack', satchelGeo, matLeather));
    satchelMesh.position.set(0, satchelHostY, satchelAnchor[2] - 0.018 * S);
    trunk.upperTorsoHost.add(satchelMesh);
    satchelGeo.dispose();

    const flapGeo = makeRoundedBox(0.186 * S, 0.068 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const flapMesh = makeMesh('back_pack_flap', flapGeo, matCoat);
    flapMesh.position.set(0, satchelHostY + 0.036 * S, satchelAnchor[2] - 0.056 * S);
    trunk.upperTorsoHost.add(flapMesh);
    flapGeo.dispose();

    const emblemPlateGeo = new THREE.CylinderGeometry(0.034 * S, 0.034 * S, 0.012 * S, 16);
    emblemPlateGeo.rotateX(Math.PI * 0.5);
    const emblemPlate = makeMesh('back_emblem_medallion', emblemPlateGeo, matBrass, false);
    emblemPlate.position.set(0, satchelHostY - 0.016 * S, satchelAnchor[2] - 0.057 * S);
    trunk.upperTorsoHost.add(emblemPlate);
    emblemPlateGeo.dispose();
    mountSurfaceDecal('back_reticle_decal', emblemPlate, decalReticle, [0.058 * S, 0.058 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const spyglassGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.022 * S, 0.02 * S], [0.022 * S, 0.13 * S],
        [0.026 * S, 0.14 * S], [0.026 * S, 0.19 * S], [0.020 * S, 0.20 * S], [0, 0.20 * S]
    ], 14);
    spyglassGeo.rotateZ(-Math.PI * 0.5);
    const spyglassMesh = markNamedPart(makeMesh('back_spyglass', spyglassGeo, matBrass));
    spyglassMesh.position.set(-0.095 * S, satchelHostY + 0.088 * S, satchelAnchor[2] - 0.012 * S);
    spyglassMesh.rotation.z = 0.08;
    trunk.upperTorsoHost.add(spyglassMesh);
    spyglassGeo.dispose();

    const spyLensGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.010 * S, 12);
    spyLensGeo.rotateZ(-Math.PI * 0.5);
    const spyLens = makeMesh('back_spyglass_lens', spyLensGeo, matOptic, false);
    spyLens.position.set(0.108 * S, satchelHostY + 0.104 * S, satchelAnchor[2] - 0.012 * S);
    spyLens.rotation.z = 0.08;
    trunk.upperTorsoHost.add(spyLens);
    spyLensGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0.060 * S, 0], [0.078 * S, 0.008 * S], [0.082 * S, 0.036 * S], [0.072 * S, 0.044 * S], [0.060 * S, 0.034 * S]
    ], 18);
    const collarMesh = makeMesh('shirt_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.014 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: opticHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    const rBlush = 0.026 * L.headH;
    const blushGeo = new THREE.SphereGeometry(rBlush, 10, 8);
    blushGeo.scale(1.35, 0.65, 0.28);
    const blushMeshes = [];
    for (const sgn of [-1, 1]) {
        const bMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(bMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.0015 * S
        });
        blushMeshes.push({ mesh: bMesh, partRole: 'blush' });
    }
    blushGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line', extraFeatureMeshes: blushMeshes
    });

    const eyeCenterR = evalVinylHeadPoint(L.headH, -22, -4, 0.022 * S);
    const templePtR = evalVinylHeadPoint(L.headH, -76, -2, 0.012 * S);
    const earAnchorR = evalVinylHeadPoint(L.headH, -88, -3, 0.008 * S);
    const monocleGroup = makeGroup('deadeye_monocle');
    monocleGroup.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(monocleGroup);

    const rLens = 0.044 * S;
    const lensHousingGeo = new THREE.TorusGeometry(rLens, 0.009 * S, 10, 20);
    const lensHousing = markNamedPart(makeMesh('monocle_housing', lensHousingGeo, matBrass, false));
    lensHousing.position.set(eyeCenterR[0], eyeCenterR[1], eyeCenterR[2]);
    lensHousing.rotation.y = -0.34;
    monocleGroup.add(lensHousing);
    lensHousingGeo.dispose();

    const lensGlassGeo = new THREE.CylinderGeometry(rLens * 0.86, rLens * 0.86, 0.008 * S, 16);
    lensGlassGeo.rotateX(Math.PI * 0.5);
    const lensGlass = makeMesh('monocle_optic_lens', lensGlassGeo, matOptic, false);
    lensGlass.position.set(eyeCenterR[0], eyeCenterR[1], eyeCenterR[2] + 0.002 * S);
    lensGlass.rotation.y = -0.34;
    monocleGroup.add(lensGlass);
    lensGlassGeo.dispose();

    const hoodCapGeo = makeRoundedBox(0.046 * S, 0.018 * S, 0.032 * S, 0.006 * S, 2, 2.4);
    const hoodCap = makeMesh('monocle_brow_hood', hoodCapGeo, matSteel, false);
    hoodCap.position.set(eyeCenterR[0], eyeCenterR[1] + rLens * 0.92, eyeCenterR[2] + 0.006 * S);
    hoodCap.rotation.y = -0.34;
    monocleGroup.add(hoodCap);
    hoodCapGeo.dispose();

    const armTubeGeo = makeTaperedTube([
        [eyeCenterR[0] - rLens * 0.88, eyeCenterR[1], eyeCenterR[2] - 0.004 * S],
        [templePtR[0] - 0.012 * S, templePtR[1], templePtR[2]],
        [earAnchorR[0] - 0.006 * S, earAnchorR[1], earAnchorR[2]]
    ], [0.007 * S, 0.008 * S, 0.009 * S], 10, 8, { profile: 'strap', aspect: 0.65 });
    monocleGroup.add(makeMesh('monocle_temple_arm', armTubeGeo, matBrass, false));
    armTubeGeo.dispose();

    const earStudGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.012 * S, 10);
    earStudGeo.rotateZ(Math.PI * 0.5);
    const earStud = makeMesh('monocle_ear_stud', earStudGeo, matSteel, false);
    earStud.position.set(earAnchorR[0] - 0.004 * S, earAnchorR[1], earAnchorR[2]);
    monocleGroup.add(earStud);
    earStudGeo.dispose();

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, {
        hasAhoge: headgearStyle === 'none',
        underHelmet: headgearStyle !== 'none'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'wide_brim') {
        const hatGroup = makeGroup('outlaw_hat_group');
        hatGroup.position.set(0, L.headH * 0.80, -0.012 * S);
        hatGroup.rotation.set(-0.08, 0.05, -0.07);
        trunk.headPivot.add(hatGroup);

        const hatProfileGeo = makeLatheProfile([
            [0, -0.006 * S],
            [0.34 * S, 0.006 * S],
            [0.36 * S, 0.020 * S],
            [0.24 * S, 0.014 * S],
            [0.195 * S, 0.022 * S],
            [0.175 * S, 0.145 * S],
            [0.135 * S, 0.178 * S],
            [0.065 * S, 0.168 * S],
            [0, 0.158 * S]
        ], 26, [1.02, 1.0, 1.12]);
        hatGroup.add(markNamedPart(makeMesh('outlaw_wide_hat', hatProfileGeo, matCoat)));
        hatProfileGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0.190 * S, 0.018 * S],
            [0.198 * S, 0.022 * S],
            [0.194 * S, 0.056 * S],
            [0.184 * S, 0.060 * S]
        ], 22, [1.03, 1.0, 1.13]);
        hatGroup.add(makeMesh('hat_leather_band', bandGeo, matLeather));
        bandGeo.dispose();

        const hatBuckleGeo = makeRoundedBox(0.022 * S, 0.040 * S, 0.044 * S, 0.006 * S, 2, 2.4);
        const hatBuckle = makeMesh('hat_band_buckle', hatBuckleGeo, matBrass, false);
        hatBuckle.position.set(0.192 * S, 0.039 * S, 0.052 * S);
        hatBuckle.rotation.y = 0.25;
        hatGroup.add(hatBuckle);
        hatBuckleGeo.dispose();

        const featherGeo = makeTaperedTube([
            [0.192 * S, 0.042 * S, 0.035 * S],
            [0.228 * S, 0.115 * S, -0.010 * S],
            [0.255 * S, 0.192 * S, -0.062 * S]
        ], [0.008 * S, 0.018 * S, 0.004 * S], 10, 8, { profile: 'ribbon', aspect: 0.35 });
        hatGroup.add(makeMesh('hat_plume_feather', featherGeo, matScarf, false));
        featherGeo.dispose();
    } else if (headgearStyle === 'ranger_hood') {
        const hoodGeo = makeHoodShell(L.headH, { style: 'ranger_pointed', expand: 1.08, faceOpenHalfWDeg: 56 });
        const hoodMesh = markNamedPart(makeMesh('deadeye_ranger_hood', hoodGeo, matCoat));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matShirt, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.18, yEndFrac: 0.34, clearance: 0.020 * S, flareTop: 0.006 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, trimGeo, matBrass, false));
        trimGeo.dispose();

        if (side === 'l') {
            const bezelGeo = new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.014 * S, 14);
            bezelGeo.rotateZ(-Math.PI * 0.5);
            const bezelMesh = makeMesh('wrist_compass_bezel', bezelGeo, matBrass, false);
            bezelMesh.position.set(0.058 * S, -L.lowerArmLen * 0.56, 0.010 * S);
            arm.lowerAttachFrame.add(bezelMesh);
            bezelGeo.dispose();
            mountSurfaceDecal('wrist_compass_dial', bezelMesh, decalCompass, [0.040 * S, 0.040 * S], {
                face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_ranged', 'weapon_melee', 'tool'] : ['weapon_ranged', 'shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { weapon_ranged: [-Math.PI / 2, 0, 0], shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.12 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.13 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const rimGeo = makeRoundedBox(pW * 0.72, 0.018 * S, 0.088 * S, 0.006 * S, 2, 2.4);
                const rimMesh = makeMesh(`pauldron_crest_${side}`, rimGeo, matBrass, false);
                rimMesh.position.set(sgn * (pW * 0.38), 0.038 * S, 0);
                rimMesh.rotation.z = -sgn * 0.38;
                pPivot.add(rimMesh);
                rimGeo.dispose();
            }
        }
    }

    let legR = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrousers, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        if (side === 'r') legR = leg;
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootHost = footPivot ?? leg.lowerAttachFrame;
        buildStylizedBoot(side, bootHost, { leather: matLeather, sole: matHair, hardware: matBrass }, { leg, soleH: L.soleH, scale: S });

        const spurY = footPivot ? (L.soleH * 0.55) : (-L.lowerLegLen + L.soleH * 0.55);
        const spurYokeGeo = makeRoundedBox(0.072 * S, 0.014 * S, 0.052 * S, 0.005 * S, 2, 2.4);
        const spurYoke = makeMesh(`boot_spur_yoke_${side}`, spurYokeGeo, matBrass, false);
        spurYoke.position.set(0, spurY, -0.058 * S);
        bootHost.add(spurYoke);
        spurYokeGeo.dispose();

        const rSpur = 0.019 * S;
        const rowelGeo = new THREE.CylinderGeometry(rSpur, rSpur, 0.008 * S, 10);
        rowelGeo.rotateZ(Math.PI * 0.5);
        const rowelMesh = makeMesh(`boot_spur_rowel_${side}`, rowelGeo, matSteel, false);
        rowelMesh.position.set(0, spurY, -0.092 * S);
        bootHost.add(rowelMesh);
        rowelGeo.dispose();
    }

    if (legR) {
        const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.155 * S, 0.088 * S, 0.016 * S, 2, 2.4, 1.18), 0.10);
        const holsterMesh = markNamedPart(makeMesh('thigh_holster_r', holsterGeo, matLeather));
        holsterMesh.position.set(-0.078 * S, -L.upperLegLen * 0.44, 0.012 * S);
        holsterMesh.rotation.z = -0.08;
        legR.upperAttachFrame.add(holsterMesh);
        holsterGeo.dispose();

        const strapGeo = makeConformedLimbCuff(legR, { segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.54, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        legR.upperAttachFrame.add(makeMesh('thigh_holster_strap', strapGeo, matLeather, false));
        strapGeo.dispose();

        const snapGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.010 * S, 10);
        snapGeo.rotateZ(Math.PI * 0.5);
        const snapMesh = makeMesh('holster_brass_snap', snapGeo, matBrass, false);
        snapMesh.position.set(-0.106 * S, -L.upperLegLen * 0.36, 0.018 * S);
        legR.upperAttachFrame.add(snapMesh);
        snapGeo.dispose();

        addSocket('thigh_holster_r', legR.upperBone, [-0.092 * S, -L.upperLegLen * 0.40, 0.016 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_ranged', 'weapon_melee']
        });
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.48, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.052 * S, 0.095 * S, 0.086 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_ammo_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0] + 0.014 * S, pouchPos[1] - 0.04 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.058 * S, 0.036 * S, 0.090 * S, 0.008 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap_l', pouchFlapGeo, matBrass, false);
    pouchFlap.position.set(pouchPos[0] + 0.016 * S, pouchPos[1] - 0.006 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.032 * S, pouchPos[1] - 0.04 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'l', tasselMat: matBrass, tailLen: 0.42 * S, frontDrapeLen: 0.24 * S
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addAutoCollider(animGroup, { name: 'col_deadeye_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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