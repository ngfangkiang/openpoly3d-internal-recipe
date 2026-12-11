// Asset: zombie_cop | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi undead patrol officer with peaked cap / hinged riot visor, Sam Browne strap, radio pack & duty belt gear.

export const meta = {
    id: 'zombie_cop',
    name: 'Zombie Cop',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'zombie', 'police', 'undead', 'post_apocalyptic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_patrol', options: ['metro_patrol', 'swat_riot', 'hazmat_quarantine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.20, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'peaked_cap', options: ['peaked_cap', 'riot_helmet', 'bare_undead'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro Patrol', values: { colorway: 'metro_patrol', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'peaked_cap', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Walker', values: { colorway: 'metro_patrol', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_undead', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'SWAT Juggernaut', values: { colorway: 'swat_riot', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'riot_helmet', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Quarantine', values: { colorway: 'hazmat_quarantine', accentColor: '#76FF03', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'peaked_cap', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Riot Officer', values: { colorway: 'swat_riot', accentColor: '#FF3B6B', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'riot_helmet', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['police_riot_baton', 'tactical_riot_shield', 'abandoned_patrol_cruiser', 'quarantine_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_patrol', 'swat_riot', 'hazmat_quarantine'], 'metro_patrol');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.20, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['peaked_cap', 'riot_helmet', 'bare_undead'], 'peaked_cap');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        metro_patrol: {
            uniform: '#2A446E', vest: '#1F2735', leather: '#3B2D24', brass: '#D4A24C', steel: '#9AA8B8',
            skin: '#8FA882', bruise: '#5B6E56', hair: '#262A34', tie: '#202A3A', glow: '#76FF03', visor: '#7CC8F8'
        },
        swat_riot: {
            uniform: '#333B48', vest: '#20252E', leather: '#2C2826', brass: '#B8C4D0', steel: '#6E7A88',
            skin: '#849E89', bruise: '#50645A', hair: '#2A2E38', tie: '#384152', glow: '#FF3B6B', visor: '#93C5FD'
        },
        hazmat_quarantine: {
            uniform: '#C8942E', vest: '#29303B', leather: '#473422', brass: '#D4A24C', steel: '#8E9BA8',
            skin: '#94B07A', bruise: '#627854', hair: '#2B2F36', tie: '#3C2922', glow: '#00E5FF', visor: '#A7F3D0'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.metro_patrol;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rEye: 0.064 * 0.42 * S,
        rNeck: 0.058 * S,
        packW: 0.18 * S,
        packH: 0.17 * S,
        packD: 0.072 * S
    });

    const matSkin = makeMat('mat_zcop_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02 });
    const matBruise = makeMat('mat_zcop_bruise', 'organic_skin', { color: pal.bruise, roughness: 0.50, metalness: 0.02 });
    const matUniform = makeMat('mat_zcop_uniform', 'cloth_accent', { color: pal.uniform, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_zcop_vest', 'primary_surface', { color: pal.vest, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_zcop_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.05, microKind: 'leather' });
    const matBrass = makeMat('mat_zcop_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matSteel = makeMat('mat_zcop_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matHair = makeMat('mat_zcop_hair', 'primary_surface', { color: pal.hair, roughness: 0.44, metalness: 0.04, aoBottom: 0.72 });
    const matTie = makeMat('mat_zcop_tie', 'cloth_accent', { color: pal.tie, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBandage = makeMat('mat_zcop_bandage', 'cloth_accent', { color: '#E5DBC7', roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matVisor = makeMat('mat_zcop_visor', 'glass_clear', { color: pal.visor, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.56, depthWrite: false });
    const matGlow = makeMat('mat_zcop_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_zcop_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E4C1B';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.fillStyle = '#20314D';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.72, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F7DC88';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rr = i % 2 === 0 ? rOut * 0.52 : rOut * 0.22;
            const px = cx + Math.cos(ang) * rr;
            const py = cy + Math.sin(ang) * rr;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('13', cx, cy + h * 0.02, w * 0.36);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });

    const matPoliceBackDecal = makeCanvasDecal('mat_zcop_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181E29';
        ctx.fillRect(w * 0.04, h * 0.14, w * 0.92, h * 0.72);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = h * 0.06;
        ctx.strokeRect(w * 0.06, h * 0.18, w * 0.88, h * 0.64);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `900 ${Math.round(h * 0.46)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POLICE', w * 0.5, h * 0.52, w * 0.80);
    }, { width: 512, height: 192, roughness: 0.76, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_patrol;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_zcop_skin) matByName.mat_zcop_skin.color.set(p.skin);
        if (matByName.mat_zcop_bruise) matByName.mat_zcop_bruise.color.set(p.bruise);
        if (matByName.mat_zcop_uniform) matByName.mat_zcop_uniform.color.set(p.uniform);
        if (matByName.mat_zcop_vest) matByName.mat_zcop_vest.color.set(p.vest);
        if (matByName.mat_zcop_leather) matByName.mat_zcop_leather.color.set(p.leather);
        if (matByName.mat_zcop_brass) matByName.mat_zcop_brass.color.set(p.brass);
        if (matByName.mat_zcop_steel) matByName.mat_zcop_steel.color.set(p.steel);
        if (matByName.mat_zcop_tie) matByName.mat_zcop_tie.color.set(p.tie);
        if (matByName.mat_zcop_visor) matByName.mat_zcop_visor.color.set(p.visor);
        if (matByName.mat_zcop_glow) {
            matByName.mat_zcop_glow.color.set(g);
            setDayEmissive(matByName.mat_zcop_glow, g, 0.22);
            setNightEmissive(matByName.mat_zcop_glow, g, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matVest);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matUniform));
    trunk.torsoPivot.add(torsoMesh);

    const shirtGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.95, {
        clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('uniform_shirt', shirtGeo, matUniform)));
    shirtGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.40, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const vestMesh = markNamedPart(makeMesh('tactical_vest', vestGeo, matVest));
    vestMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(vestMesh);
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('duty_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.058 * S, 0.048 * S, 0.022 * S, 0.007 * S, 2, 2.5);
    const buckle = makeMesh('belt_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const tiePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.08, 0.008 * S);
    const tiePts = [
        [0, 0.09 * S], [0.018 * S, 0.06 * S], [0.026 * S, -0.06 * S],
        [0, -0.105 * S], [-0.026 * S, -0.06 * S], [-0.018 * S, 0.06 * S]
    ];
    const tieGeo = makeBeveledExtrude(tiePts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    const tieMesh = makeMesh('crooked_patrol_tie', tieGeo, matTie);
    tieMesh.position.set(tiePos[0], trunk.toUpperTorsoY(tiePos[1]), tiePos[2] + 0.004 * S);
    tieMesh.rotation.set(-0.08, 0.04, 0.16);
    trunk.upperTorsoHost.add(tieMesh);
    tieGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0.44, 0.006 * S);
    const badgeGeo = makeRoundedBox(0.056 * S, 0.056 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const badgePlate = markNamedPart(makeMesh('police_badge_plate', badgeGeo, matBrass));
    badgePlate.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgePlate.rotation.set(-0.08, 0.36, -0.06);
    trunk.upperTorsoHost.add(badgePlate);
    badgeGeo.dispose();
    mountSurfaceDecal('decal_police_badge', badgePlate, matBadgeDecal, [0.050 * S, 0.050 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const tagPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, -0.44, 0.006 * S);
    const nameTagGeo = makeRoundedBox(0.054 * S, 0.020 * S, 0.010 * S, 0.003 * S, 2, 2.4);
    const nameTag = makeMesh('chest_nameplate', nameTagGeo, matBrass);
    nameTag.position.set(tagPos[0], trunk.toUpperTorsoY(tagPos[1]), tagPos[2]);
    nameTag.rotation.set(-0.06, -0.36, 0.05);
    trunk.upperTorsoHost.add(nameTag);
    nameTagGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.72, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.05, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    const strapMesh = markNamedPart(makeMesh('sam_browne_strap', strapGeo, matLeather));
    trunk.torsoPivot.add(strapMesh);
    strapGeo.dispose();

    const micPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84, 0.56, 0.022 * S);
    const micGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.026 * S, 0.006 * S, 2, 2.4);
    const micMesh = makeMesh('shoulder_radio_mic', micGeo, matVest);
    micMesh.position.set(micPos[0], trunk.toUpperTorsoY(micPos[1]), micPos[2]);
    micMesh.rotation.set(-0.14, 0.42, 0.10);
    trunk.upperTorsoHost.add(micMesh);
    micGeo.dispose();

    const micLedGeo = new THREE.SphereGeometry(0.008 * S, 8, 8);
    const micLed = makeMesh('radio_mic_led', micLedGeo, matGlow, false);
    micLed.position.set(0.010 * S, 0.016 * S, 0.012 * S);
    micMesh.add(micLed);
    micLedGeo.dispose();

    const holsterPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.48, 0.016 * S);
    const holsterGeo = makeRoundedBox(0.048 * S, 0.11 * S, 0.072 * S, 0.012 * S, 2, 2.4, 0.84);
    const holster = markNamedPart(makeMesh('duty_holster_r', holsterGeo, matLeather));
    holster.position.set(holsterPos[0] - 0.012 * S, holsterPos[1] - 0.025 * S, holsterPos[2] + 0.012 * S);
    holster.rotation.set(0.08, 0, -0.10);
    trunk.torsoPivot.add(holster);
    holsterGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI * 0.44, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.044 * S, 0.068 * S, 0.062 * S, 0.010 * S, 2, 2.4);
    const pouchL = makeMesh('belt_ammo_pouch_l', pouchGeo, matLeather);
    pouchL.position.set(pouchPos[0] + 0.010 * S, pouchPos[1], pouchPos[2] + 0.015 * S);
    trunk.torsoPivot.add(pouchL);
    pouchGeo.dispose();

    const cuffAnchor = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.72, 0.016 * S);
    const rCuff = 0.028 * S;
    for (let ci = 0; ci < 2; ci++) {
        const cuffGeo = new THREE.TorusGeometry(rCuff, 0.006 * S, 8, 16);
        const cuffMesh = makeMesh(`handcuff_ring_${ci + 1}`, cuffGeo, matSteel);
        cuffMesh.position.set(cuffAnchor[0] + ci * 0.018 * S, cuffAnchor[1] - 0.032 * S - ci * 0.014 * S, cuffAnchor[2] - 0.008 * S);
        cuffMesh.rotation.set(0.18, 0.65 + ci * 0.35, 0.12);
        trunk.torsoPivot.add(cuffMesh);
        cuffGeo.dispose();
    }

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0.018 * S);
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.018 * S, 2, 2.4), 0.10);
    const backPack = markNamedPart(makeMesh('patrol_radio_pack', packGeo, matVest));
    backPack.position.set(0, trunk.toUpperTorsoY(backPos[1]), backPos[2] - L.packD * 0.34);
    trunk.upperTorsoHost.add(backPack);
    packGeo.dispose();
    mountSurfaceDecal('decal_police_back', backPack, matPoliceBackDecal, [L.packW * 0.86, L.packH * 0.36], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.025 * S], conformToSurface: 'auto'
    });

    const antGeo = makeTaperedTube(
        [[0.055 * S, L.packH * 0.42, 0], [0.062 * S, L.packH * 0.96, -0.012 * S], [0.070 * S, L.packH * 1.48, -0.028 * S]],
        [0.009 * S, 0.006 * S, 0.004 * S], 10, 8
    );
    backPack.add(makeMesh('radio_antenna', antGeo, matSteel));
    antGeo.dispose();

    const packBeaconGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.024 * S, 10);
    const packBeacon = makeMesh('radio_status_beacon', packBeaconGeo, matGlow, false);
    packBeacon.position.set(-0.052 * S, L.packH * 0.52, -0.004 * S);
    backPack.add(packBeacon);
    packBeaconGeo.dispose();

    if (pauldronsTier === 3) {
        const traumaPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0, 0.010 * S);
        const traumaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S * buildWidth, 0.15 * S, 0.026 * S, 0.009 * S, 2, 2.5, 1.06), 0.10);
        const traumaPlate = makeMesh('swat_trauma_plate', traumaGeo, matVest);
        traumaPlate.position.set(0, trunk.toUpperTorsoY(traumaPos[1]), traumaPos[2]);
        trunk.upperTorsoHost.add(traumaPlate);
        traumaGeo.dispose();
    }

    const neckGeo = new THREE.CylinderGeometry(L.rNeck * 0.96, L.rNeck * 1.06, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 1.30, 0], [L.rNeck * 1.38, 0.020 * S],
        [L.rNeck * 1.24, 0.042 * S], [0, 0.042 * S]
    ], 16);
    const collarMesh = makeMesh('uniform_collar', collarGeo, matUniform);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const eyeL = buildStylizedEye('eye_l', {
        radius: L.rEye * 1.04, irisColor: glowHex, pupilShape: 'round',
        highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
    });
    snapToSurface(eyeL.group, headMesh, { parent: trunk.headPivot, azimuthDeg: 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

    const eyeR = buildStylizedEye('eye_r', {
        radius: L.rEye * 0.88, irisColor: glowHex, pupilShape: 'round',
        highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.bruise, skinMat: matSkin
    });
    snapToSurface(eyeR.group, headMesh, { parent: trunk.headPivot, azimuthDeg: -22, elevationDeg: -6, normalOffset: -L.rEye * 0.20 });

    const cheekPt = evalVinylHeadPoint(L.headH, -38, -14, 0.004 * S);
    const cheekPatchGeo = makeRoundedBox(0.042 * S, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.4);
    const cheekPatch = makeMesh('cheek_bandage', cheekPatchGeo, matBandage);
    cheekPatch.position.set(cheekPt[0], L.headH * 0.46 + cheekPt[1], cheekPt[2]);
    cheekPatch.rotation.set(0.08, -0.58, 0.26);
    trunk.headPivot.add(cheekPatch);
    cheekPatchGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, lip: matBruise, teeth: matBandage
    }, {
        headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'sculpted_cavity', accentColor: glowHex
    });

    if (headgearStyle === 'peaked_cap') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const capGroup = markNamedPart(new THREE.Group());
        capGroup.name = 'police_peaked_cap';
        capGroup.position.set(0, L.headH * 0.46 + 0.085 * S, 0.004 * S);
        capGroup.rotation.set(-0.08, 0.05, -0.11);
        trunk.headPivot.add(capGroup);

        const capBandGeo = makeLatheProfile([
            [0, 0], [L.headRx * 0.96, 0], [L.headRx * 0.98, 0.042 * S], [0, 0.042 * S]
        ], 20, [1.0, 1.0, 0.96]);
        capGroup.add(makeMesh('cap_band', capBandGeo, matVest));
        capBandGeo.dispose();

        const capCrownGeo = makeLatheProfile([
            [0, 0.036 * S], [L.headRx * 0.96, 0.036 * S], [L.headRx * 1.18, 0.098 * S],
            [L.headRx * 1.12, 0.128 * S], [L.headRx * 0.52, 0.136 * S], [0, 0.132 * S]
        ], 20, [1.0, 1.0, 1.02]);
        capGroup.add(makeMesh('cap_crown', capCrownGeo, matUniform));
        capCrownGeo.dispose();

        const brimPts = [
            [-L.headRx * 0.78, 0], [-L.headRx * 0.62, 0.115 * S], [0, 0.145 * S],
            [L.headRx * 0.62, 0.115 * S], [L.headRx * 0.78, 0]
        ];
        const brimGeo = makeBeveledExtrude(brimPts, 0.014 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 });
        const capBrim = makeMesh('cap_visor_brim', brimGeo, matLeather);
        capBrim.position.set(0, 0.012 * S, L.headRz * 0.56);
        capBrim.rotation.set(0.24, 0, 0);
        capGroup.add(capBrim);
        brimGeo.dispose();

        const cordPts = [];
        for (let i = 0; i <= 8; i++) {
            const a = -Math.PI * 0.36 + (i / 8) * Math.PI * 0.72;
            cordPts.push([Math.sin(a) * L.headRx * 0.99, 0.038 * S, Math.cos(a) * L.headRz * 0.99]);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.007 * S, 12, 8);
        capGroup.add(makeMesh('cap_gold_cord', cordGeo, matBrass));
        cordGeo.dispose();

        const capBadgeGeo = makeRoundedBox(0.044 * S, 0.048 * S, 0.014 * S, 0.005 * S, 2, 2.4, 1.08);
        const capBadge = makeMesh('cap_front_badge', capBadgeGeo, matBrass);
        capBadge.position.set(0, 0.088 * S, L.headRz * 1.06);
        capBadge.rotation.set(-0.22, 0, 0);
        capGroup.add(capBadge);
        capBadgeGeo.dispose();
    } else if (headgearStyle === 'riot_helmet') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', faceOpenHalfWDeg: 56, faceTopElevDeg: 26, faceBotElevDeg: -22,
            chinGuard: false, browPeak: 0.012 * S, expand: 1.09
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('riot_helmet_shell', helmGeo, matVest));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotOffset = [0, 0.04 * S, 0.02 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
            visorPivotOffset[0], L.headH * 0.46 + visorPivotOffset[1], visorPivotOffset[2]
        ], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 5] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.22, 0, 0] });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'riot_shield', pivotOrigin: visorPivotOffset
        });
        const visorMesh = markNamedPart(makeMesh('riot_visor_shield', visorGeo, matVisor));
        visorOffset.add(visorMesh);
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.022 * S, 10);
            const bolt = makeMesh(`visor_bolt_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(sgn * (L.headRx * 1.12), L.headH * 0.46 + 0.04 * S, 0.02 * S);
            trunk.headPivot.add(bolt);
            boltGeo.dispose();
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const wrapPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const el = 34 + Math.sin((az * Math.PI) / 180) * 6;
            const p = evalVinylHeadPoint(L.headH, az, el, 0.012 * S);
            wrapPts.push([p[0], L.headH * 0.46 + p[1], p[2]]);
        }
        const wrapGeo = makeTaperedTube(wrapPts, 0.018 * S, 20, 8, { profile: 'strap', aspect: 0.45, closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('head_bandage_wrap', wrapGeo, matBandage)));
        wrapGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUniform, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.62, yEndFrac: 0.95, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.012 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveCuffGeo, matUniform));
        sleeveCuffGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.48, yEndFrac: 0.90, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_guard_${side}`, bracerGeo, side === 'l' ? matLeather : matVest));
        bracerGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const epGeo = makeRoundedBox(0.072 * S, 0.014 * S, 0.044 * S, 0.004 * S, 2, 2.4);
            const ep = makeMesh(`epaulette_${side}`, epGeo, matVest);
            ep.position.set(sgn * (L.shoulderHalfW - 0.048 * S), trunk.toUpperTorsoY(L.torsoH * 0.95), 0);
            ep.rotation.z = -sgn * 0.16;
            trunk.upperTorsoHost.add(ep);
            epGeo.dispose();

            const studGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 8);
            const stud = makeMesh(`epaulette_stud_${side}`, studGeo, matBrass);
            stud.position.set(-sgn * 0.018 * S, 0.008 * S, 0);
            ep.add(stud);
            studGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.12 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.13 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`riot_pauldron_${side}`, pGeo, pauldronsTier === 3 ? matVest : matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matVest, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePadGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.30, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`knee_pad_${side}`, kneePadGeo, side === 'r' ? matLeather : matBandage));
        kneePadGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-(L.hipSpreadX + 0.08 * S), 0.04 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.08 * S, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_zombie_cop_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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