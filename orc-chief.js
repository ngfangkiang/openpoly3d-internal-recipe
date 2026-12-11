// Asset: orc_chief | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Orc Warlord with tusked jaw, articulated ears/pauldrons, and tribal back totem

export const meta = {
    id: 'orc_chief',
    name: 'Orc Chief',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'orc', 'chief', 'warlord', 'monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironjaw_clan', options: ['ironjaw_clan', 'bloodtusk_horde', 'ash_shaman'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.06, max: 1.36, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'war_mohawk', options: ['war_mohawk', 'horned_helm', 'topknot_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironjaw Chief', values: { colorway: 'ironjaw_clan', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'war_mohawk', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Clan Raider', values: { colorway: 'ironjaw_clan', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'topknot_crest', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Bloodtusk Overlord', values: { colorway: 'bloodtusk_horde', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Ash Shaman', values: { colorway: 'ash_shaman', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'war_mohawk', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Horned Warlord', values: { colorway: 'bloodtusk_horde', accentColor: '#FF3B6B', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orc_battle_cleaver', 'spiked_war_shield', 'tribal_war_banner', 'orc_warg_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, evalVinylHeadPoint, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironjaw_clan', 'bloodtusk_horde', 'ash_shaman'], 'ironjaw_clan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.06, 1.36, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['war_mohawk', 'horned_helm', 'topknot_crest'], 'war_mohawk');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ironjaw_clan: {
            skin: '#588248', lip: '#3D5C34', cloth: '#B5383E', leather: '#5A3A22', fur: '#6B5644',
            iron: '#3E4652', brass: '#D4A24C', bone: '#E8DEC8', hair: '#262A34', eye: '#FF9E2C', rune: '#FF9E2C'
        },
        bloodtusk_horde: {
            skin: '#6F7D3E', lip: '#4E582B', cloth: '#9E2430', leather: '#472B1B', fur: '#524438',
            iron: '#343A42', brass: '#C99038', bone: '#ECE2CE', hair: '#2A2220', eye: '#FF3B6B', rune: '#FF3B6B'
        },
        ash_shaman: {
            skin: '#5E6E64', lip: '#404D46', cloth: '#3B4A5E', leather: '#3B2D24', fur: '#7B746C',
            iron: '#454E5A', brass: '#CFA658', bone: '#E5DFD0', hair: '#30343E', eye: '#00E5FF', rune: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ironjaw_clan;
    const runeHex = resolveHex(accentColor, pal.rune);
    const eyeHex = resolveHex(accentColor, pal.eye);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.10 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.048 * S
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matLip = makeMat('mat_orc_lip', 'organic_skin', { color: pal.lip, roughness: 0.48, metalness: 0.02 });
    const matCloth = makeMat('mat_orc_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_orc_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matFur = makeMat('mat_orc_fur', 'primary_surface', { color: pal.fur, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_orc_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_orc_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matBone = makeMat('mat_orc_bone', 'secondary_trim', { color: pal.bone, roughness: 0.56, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_orc_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matRune = makeMat('mat_orc_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matClanDecal = makeCanvasDecal('mat_orc_clan_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#2B221D';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8DEC8';
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sgn * w * 0.11, cy + h * 0.20);
            ctx.quadraticCurveTo(cx + sgn * w * 0.28, cy + h * 0.02, cx + sgn * w * 0.18, cy - h * 0.26);
            ctx.quadraticCurveTo(cx + sgn * w * 0.14, cy - h * 0.02, cx + sgn * w * 0.04, cy + h * 0.14);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#B5383E';
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.22);
        ctx.lineTo(cx + w * 0.10, cy + h * 0.04);
        ctx.lineTo(cx, cy + h * 0.22);
        ctx.lineTo(cx - w * 0.10, cy + h * 0.04);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironjaw_clan;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_orc_lip) matByName.mat_orc_lip.color.set(p.lip);
        if (matByName.mat_orc_cloth) matByName.mat_orc_cloth.color.set(p.cloth);
        if (matByName.mat_orc_leather) matByName.mat_orc_leather.color.set(p.leather);
        if (matByName.mat_orc_fur) matByName.mat_orc_fur.color.set(p.fur);
        if (matByName.mat_orc_iron) matByName.mat_orc_iron.color.set(p.iron);
        if (matByName.mat_orc_brass) matByName.mat_orc_brass.color.set(p.brass);
        if (matByName.mat_orc_hair) matByName.mat_orc_hair.color.set(p.hair);
        if (matByName.mat_orc_rune) {
            matByName.mat_orc_rune.color.set(g);
            setDayEmissive(matByName.mat_orc_rune, g, 0.28);
            setNightEmissive(matByName.mat_orc_rune, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5,
        waistTuck: 0.84,
        hipFlare: 0.96
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matLeather));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const frontTassetGeo = makeSubdividedSheet(0.18 * S * buildWidth, 0.22 * S, 0.016 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 1.12, curveZ: 0.025 * S, wrapCurvX: 1.2, centered: false
    });
    const frontTasset = makeMesh('orc_loincloth_front', frontTassetGeo, matCloth);
    frontTasset.position.set(0, 0.045 * S, pelvisD * 0.5 + 0.014 * S);
    trunk.hipsPivot.add(frontTasset);
    frontTassetGeo.dispose();

    const rearTassetGeo = makeSubdividedSheet(0.20 * S * buildWidth, 0.23 * S, 0.016 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.94, bottomWidthRatio: 1.15, curveZ: -0.035 * S, wrapCurvX: -1.1, centered: false
    });
    const rearTasset = makeMesh('orc_loincloth_rear', rearTassetGeo, matFur);
    rearTasset.position.set(0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S));
    trunk.hipsPivot.add(rearTasset);
    rearTassetGeo.dispose();

    const hipPouchGeo = makeRoundedBox(0.088 * S, 0.095 * S, 0.056 * S, 0.016 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('orc_hip_pouch_l', hipPouchGeo, matLeather));
    hipPouch.position.set(pelvisW * 0.5 + 0.022 * S, 0.025 * S, 0.02 * S);
    hipPouch.rotation.z = 0.14;
    trunk.hipsPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.026 * S, 0.028 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('orc_hip_pouch_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pelvisW * 0.5 + 0.052 * S, 0.028 * S, 0.02 * S);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('orc_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 52, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_war_vest', vestGeo, matLeather)));
    vestGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.56, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('orc_chest_gorget', cuirassGeo, matIron));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const rBuckle = 0.048 * S;
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.008 * S);
    const buckleGeo = makeLatheProfile([
        [0, -0.012 * S],
        [rBuckle * 1.08, -0.012 * S],
        [rBuckle * 1.04, 0.006 * S],
        [rBuckle * 0.94, 0.012 * S],
        [0, 0.012 * S]
    ], 16);
    const buckleMesh = markNamedPart(makeMesh('orc_belt_buckle', buckleGeo, matBrass));
    buckleMesh.rotation.x = Math.PI * 0.5;
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    mountSurfaceDecal('orc_clan_buckle_decal', buckleMesh, matClanDecal, [rBuckle * 1.66, rBuckle * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.torsoPivot
    });

    const strapStart = [L.torsoW * 0.34, L.torsoH * 0.92, 0.015 * S];
    const strapEnd = [-L.torsoW * 0.42, 0.11 * S, 0.025 * S];
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.042 * S, strapThick: 0.014 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const rStud = 0.011 * S;
    for (const [idx, frac] of [0.28, 0.52, 0.74].entries()) {
        const yS = 0.14 * S + (L.torsoH * 0.74) * frac;
        const angS = (frac - 0.5) * 0.92;
        const pS = torsoSpec.evalOuterSurfaceAt(yS, angS, 0.020 * S);
        const studGeo = new THREE.CylinderGeometry(rStud * 0.85, rStud, 0.014 * S, 8);
        const stud = makeMesh(`orc_bandolier_stud_${idx + 1}`, studGeo, idx === 1 ? matRune : matBrass, false);
        stud.rotation.x = Math.PI * 0.5;
        stud.position.set(pS[0], pS[1], pS[2]);
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const mantleW = L.torsoW * 1.18;
    const mantleGeo = makeCurvedPatch(mantleW, 0.24 * S, 0.032 * S, 2.2 / Math.max(0.1, mantleW), 0.9 / Math.max(0.1, 0.24 * S), { oval: 0.78 });
    const mantleMesh = markNamedPart(makeMesh('orc_fur_mantle', mantleGeo, matFur));
    mantleMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.74), -(L.torsoD * 0.5 + 0.024 * S));
    mantleMesh.rotation.y = Math.PI;
    trunk.upperTorsoHost.add(mantleMesh);
    mantleGeo.dispose();

    const backRackZ = -(L.torsoD * 0.5 + 0.048 * S);
    const rackBarGeo = makeRoundedBox(0.24 * S * buildWidth, 0.042 * S, 0.036 * S, 0.010 * S, 2, 2.3);
    const rackBar = markNamedPart(makeMesh('orc_back_totem_bar', rackBarGeo, matIron));
    rackBar.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.76), backRackZ);
    trunk.upperTorsoHost.add(rackBar);
    rackBarGeo.dispose();

    for (const [idx, sgn] of [-1, 1].entries()) {
        const polePts = [
            [sgn * 0.075 * S, trunk.toUpperTorsoY(L.torsoH * 0.52), backRackZ],
            [sgn * 0.115 * S, trunk.toUpperTorsoY(L.torsoH * 0.88), backRackZ - 0.018 * S],
            [sgn * 0.165 * S, trunk.toUpperTorsoY(L.torsoH * 1.32), backRackZ - 0.042 * S]
        ];
        const poleGeo = makeTaperedTube(polePts, [0.016 * S, 0.014 * S, 0.010 * S], 8, 8);
        trunk.upperTorsoHost.add(makeMesh(`orc_totem_pole_${idx === 0 ? 'r' : 'l'}`, poleGeo, matLeather));
        poleGeo.dispose();

        const fangGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.008 * S], [0.016 * S, 0.045 * S], [0.004 * S, 0.088 * S], [0, 0.095 * S]
        ], 10);
        const fangMesh = makeMesh(`orc_totem_fang_${idx === 0 ? 'r' : 'l'}`, fangGeo, matBone);
        fangMesh.position.set(sgn * 0.165 * S, trunk.toUpperTorsoY(L.torsoH * 1.28), backRackZ - 0.042 * S);
        fangMesh.rotation.z = -sgn * 0.34;
        trunk.upperTorsoHost.add(fangMesh);
        fangGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.78), backRackZ - 0.028 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    });
    const coreGemGeo = makeLatheProfile([
        [0, -0.048 * S], [0.032 * S, -0.012 * S], [0.034 * S, 0.014 * S], [0, 0.052 * S]
    ], 6);
    corePivot.add(markNamedPart(makeMesh('orc_totem_crystal', coreGemGeo, matRune, false)));
    coreGemGeo.dispose();

    const rNeck = 0.064 * S;
    const neckGeo = new THREE.CylinderGeometry(rNeck * 0.92, rNeck * 1.06, 0.12 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('orc_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: eyeHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matSkin, lip: matLip, nose: matSkin, teeth: matBone },
        { headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle, accentColor: runeHex }
    );

    if (faceRes && faceRes.jawPivot) {
        const rTuskRing = 0.016 * S;
        const tuskRingGeo = new THREE.TorusGeometry(rTuskRing, 0.005 * S, 8, 12);
        const tuskRing = makeMesh('orc_tusk_ring_r', tuskRingGeo, matBrass, false);
        tuskRing.position.set(-0.048 * L.headH, 0.016 * L.headH, L.headRz * 0.84);
        tuskRing.rotation.set(0.35, -0.30, 0.2);
        faceRes.jawPivot.add(tuskRing);
        tuskRingGeo.dispose();

        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.015 * L.headH, L.headRz * 0.94], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.012 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: side === 'l' ? { y: [-20, 20], z: [-18, 28] } : { y: [-20, 20], z: [-28, 18] }
        });
        const earPts = [
            [0, 0, 0],
            [sgn * 0.048 * S, 0.018 * S, -0.014 * S],
            [sgn * 0.095 * S, 0.042 * S, -0.032 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.026 * S, 0.018 * S, 0.005 * S], 8, 8, { profile: 'd_trim', aspect: 1.25 });
        earPivot.add(markNamedPart(makeMesh(`orc_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const earRingGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 12);
            const earRing = makeMesh('orc_ear_ring_l', earRingGeo, matBrass, false);
            earRing.position.set(0.056 * S, 0.008 * S, -0.016 * S);
            earRing.rotation.y = Math.PI * 0.42;
            earPivot.add(earRing);
            earRingGeo.dispose();
        }
    }

    if (headgearStyle === 'war_mohawk') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    } else if (headgearStyle === 'topknot_crest') {
        const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circletPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + i * 22.5;
            circletPts.push(evalVinylHeadPoint(L.headH, az, 36, 0.010 * S));
        }
        const circletGeo = makeTaperedTube(circletPts, 0.014 * S, 18, 8, { closed: true, profile: 'd_trim', aspect: 1.4 });
        const circlet = markNamedPart(makeMesh('orc_brow_circlet', circletGeo, matIron));
        circlet.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(circlet);
        circletGeo.dispose();

        const crestPos = evalVinylHeadPoint(L.headH, 0, 38, 0.018 * S);
        const crestGeo = makeLatheProfile([[0, -0.018 * S], [0.022 * S, 0], [0, 0.036 * S]], 6);
        const crest = makeMesh('orc_circlet_crest', crestGeo, matBrass);
        crest.position.set(crestPos[0], crestPos[1] + L.headH * 0.46, crestPos[2]);
        trunk.headPivot.add(crest);
        crestGeo.dispose();
    } else {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'combat_helm',
            expand: 1.07,
            crownExpand: 1.10,
            wallThick: 0.022 * S,
            faceOpenHalfWDeg: 60,
            faceTopElevDeg: 26,
            browPeak: 0.024 * S,
            crownRidge: 0.022 * S,
            chinGuard: false
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('orc_war_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hBase = evalVinylHeadPoint(L.headH, sgn * 72, 46, 0.012 * S);
            const hornLen = side === 'r' ? 1.0 : 0.72;
            const hornPts = [
                [hBase[0], hBase[1] + L.headH * 0.46, hBase[2]],
                [hBase[0] + sgn * 0.08 * S, hBase[1] + L.headH * 0.46 + 0.04 * S, hBase[2] + 0.02 * S],
                [hBase[0] + sgn * 0.13 * S * hornLen, hBase[1] + L.headH * 0.46 + 0.12 * S * hornLen, hBase[2] + 0.055 * S * hornLen]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.032 * S, 0.022 * S, side === 'r' ? 0.005 * S : 0.014 * S], 10, 10);
            trunk.headPivot.add(markNamedPart(makeMesh(`orc_helm_horn_${side}`, hornGeo, matBone)));
            hornGeo.dispose();

            const collarGeo = new THREE.TorusGeometry(0.031 * S, 0.008 * S, 8, 12);
            const collar = makeMesh(`orc_horn_band_${side}`, collarGeo, matBrass, false);
            collar.position.set(hBase[0] + sgn * 0.014 * S, hBase[1] + L.headH * 0.46 + 0.008 * S, hBase[2] + 0.004 * S);
            collar.rotation.y = sgn * Math.PI * 0.46;
            trunk.headPivot.add(collar);
            collarGeo.dispose();
        }
    }

    const rArmTop = 0.068 * S;
    const rArmJoint = 0.056 * S;
    const rArmEnd = 0.048 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: rArmTop, rJoint: rArmJoint, rEnd: rArmEnd,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepBandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.64, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`orc_bicep_band_${side}`, bicepBandGeo, matLeather));
        bicepBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`orc_bracer_${side}`, bracerGeo, matIron)));
        bracerGeo.dispose();

        for (const [sIdx, fY] of [0.34, 0.64].entries()) {
            const spikeGeo = makeLatheProfile([[0, 0], [0.012 * S, 0.004 * S], [0, 0.028 * S]], 6);
            const spike = makeMesh(`orc_bracer_stud_${side}_${sIdx + 1}`, spikeGeo, matBrass, false);
            spike.position.set(sgn * (rArmJoint + 0.014 * S), -L.lowerArmLen * fY, 0);
            spike.rotation.z = -sgn * Math.PI * 0.5;
            arm.lowerAttachFrame.add(spike);
            spikeGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.06
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const isHeroSide = side === 'l';
            const pScale = (0.92 + pauldronsTier * 0.14) * (isHeroSide ? 1.12 : 0.96);
            const pW = 0.145 * S * pScale;
            const pH = 0.155 * S * pScale;
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, pH, 0.026 * S, 2.7 / Math.max(0.06, pW), 1.5 / Math.max(0.06, pH), { oval: 0.74 }),
                0.14
            );
            const pMesh = markNamedPart(makeMesh(`orc_pauldron_${side}`, pGeo, isHeroSide ? matIron : matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const spikeCount = isHeroSide ? pauldronsTier : Math.max(1, pauldronsTier - 1);
            for (let k = 0; k < spikeCount; k++) {
                const zOff = (k - (spikeCount - 1) * 0.5) * 0.052 * S;
                const spH = (isHeroSide ? 0.082 : 0.058) * S * (1 + (pauldronsTier - 2) * 0.18);
                const spGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.008 * S], [0.008 * S, spH * 0.65], [0, spH]], 8);
                const sp = makeMesh(`orc_pauldron_spike_${side}_${k + 1}`, spGeo, isHeroSide ? matBone : matBrass);
                sp.position.set(sgn * (pW * 0.42), 0.048 * S, zOff);
                sp.rotation.z = -sgn * 0.42;
                pPivot.add(sp);
                spGeo.dispose();
            }
        }
    }

    const rLegTop = 0.076 * S;
    const rLegJoint = 0.062 * S;
    const rLegEnd = 0.052 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: rLegTop, rJoint: rLegJoint, rEnd: rLegEnd,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.28, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`orc_knee_guard_${side}`, kneeGeo, matIron));
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.5 + 0.048 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.04 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.03 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_orc_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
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