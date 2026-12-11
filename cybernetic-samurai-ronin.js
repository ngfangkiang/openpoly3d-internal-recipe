// Asset: cybernetic_samurai_ronin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Cybernetic Samurai Ronin with Dual Sheaths (Vinyl Chibi 1.75m, Biped Humanoid Rig)

export const meta = {
    id: 'cybernetic_samurai_ronin',
    name: 'Cybernetic Samurai Ronin with Dual Sheaths',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'dual_sheaths'],
    sceneTags: ['character', 'cyberpunk', 'samurai', 'ronin', 'scifi', 'vinyl_chibi'],
    region: ['jp'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_crimson', options: ['neo_crimson', 'ghost_titanium', 'shogun_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.94, max: 1.22, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'kasa_visor', options: ['kasa_visor', 'cyber_kabuto', 'topknot_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Neo Crimson Ronin',
            values: { colorway: 'neo_crimson', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'kasa_visor', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Unmasked Scout',
            values: { colorway: 'ghost_titanium', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'topknot_bare', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Shogun Heavy',
            values: { colorway: 'shogun_gold', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'cyber_kabuto', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Neon Kabuto Night',
            values: { colorway: 'neo_crimson', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'cyber_kabuto', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ghost Sode Kasa',
            values: { colorway: 'ghost_titanium', accentColor: '#FF3B6B', buildWidth: 1.01, pauldronsTier: 3, headgearStyle: 'kasa_visor', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['plasma_katana_blade', 'cyber_wakizashi_shortblade', 'neo_edo_lantern_post', 'cyberpunk_ramen_stall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, buildStylizedHairstyle,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_crimson', 'ghost_titanium', 'shogun_gold'], 'neo_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.22, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['kasa_visor', 'cyber_kabuto', 'topknot_bare'], 'kasa_visor');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        neo_crimson: {
            haori: '#C93B4B', armor: '#2E333B', trim: '#5A3A22', metal: '#B8C4D0', brass: '#D4A24C',
            skin: '#F4C6A8', hair: '#262A34', kasa: '#C9A46A', saya: '#242933', glow: '#00E5FF'
        },
        ghost_titanium: {
            haori: '#355070', armor: '#D6DEE8', trim: '#262A34', metal: '#9AA8B8', brass: '#D4A24C',
            skin: '#F2C1A0', hair: '#232732', kasa: '#6E7887', saya: '#2E3644', glow: '#FF3B6B'
        },
        shogun_gold: {
            haori: '#2A2E38', armor: '#3A414A', trim: '#6E4726', metal: '#D4A24C', brass: '#E6B84C',
            skin: '#F4C6A8', hair: '#3B2820', kasa: '#B88E4A', saya: '#4B232B', glow: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.neo_crimson;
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
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rNeck: 0.058 * S,
        rEye: 0.064 * 0.42 * S,
        rKatanaSaya: 0.022 * S,
        rWakiSaya: 0.018 * S,
        katanaSayaLen: 0.64 * S,
        wakiSayaLen: 0.44 * S
    });

    const matSkin = makeMat('mat_ronin_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matHaori = makeMat('mat_ronin_haori', 'cloth_accent', { color: pal.haori, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_ronin_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.68, microKind: 'carbon_weave'
    });
    const matLeather = makeMat('mat_ronin_leather', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matKasa = makeMat('mat_ronin_kasa', 'wood_natural', { color: pal.kasa, roughness: 0.76, metalness: 0.04, microKind: 'woven_basket' });
    const matSaya = makeMat('mat_ronin_saya', 'secondary_trim', { color: pal.saya, roughness: 0.32, metalness: 0.22, hdrClearcoat: 0.55 });
    const matMetal = makeMat('mat_ronin_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matBrass = makeMat('mat_ronin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.30
    });
    const matHair = makeMat('mat_ronin_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matVisor = makeMat('mat_ronin_visor', 'glass_clear', {
        color: '#1C2838', roughness: 0.10, metalness: 0.28, transparent: true, opacity: 0.78, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matGlow = makeMat('mat_ronin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.15] });

    const matClanDecal = makeCanvasDecal('mat_ronin_mon_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.56, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rOuter * 0.72, cy + Math.sin(ang) * rOuter * 0.72);
            ctx.lineTo(cx + Math.cos(ang + 0.36) * rOuter * 0.24, cy + Math.sin(ang + 0.36) * rOuter * 0.24);
            ctx.lineTo(cx + Math.cos(ang - 0.36) * rOuter * 0.24, cy + Math.sin(ang - 0.36) * rOuter * 0.24);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ronin_haori) matByName.mat_ronin_haori.color.set(p.haori);
        if (matByName.mat_ronin_armor) matByName.mat_ronin_armor.color.set(p.armor);
        if (matByName.mat_ronin_leather) matByName.mat_ronin_leather.color.set(p.trim);
        if (matByName.mat_ronin_kasa) matByName.mat_ronin_kasa.color.set(p.kasa);
        if (matByName.mat_ronin_saya) matByName.mat_ronin_saya.color.set(p.saya);
        if (matByName.mat_ronin_metal) matByName.mat_ronin_metal.color.set(p.metal);
        if (matByName.mat_ronin_brass) matByName.mat_ronin_brass.color.set(p.brass);
        if (matByName.mat_ronin_skin) matByName.mat_ronin_skin.color.set(p.skin);
        if (matByName.mat_ronin_hair) matByName.mat_ronin_hair.color.set(p.hair);
        if (matByName.mat_ronin_glow) {
            matByName.mat_ronin_glow.color.set(g);
            setDayEmissive(matByName.mat_ronin_glow, g, 0.30);
            setNightEmissive(matByName.mat_ronin_glow, g, 1.45);
        }
        if (matByName.mat_ronin_visor) {
            setDayEmissive(matByName.mat_ronin_visor, g, 0.12);
            setNightEmissive(matByName.mat_ronin_visor, g, 0.55);
        }
        if (matByName.mat_ronin_mon_decal) {
            setDayEmissive(matByName.mat_ronin_mon_decal, g, 0.18);
            setNightEmissive(matByName.mat_ronin_mon_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & Kusazuri Tassets
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.040 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matArmor);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const tassetConfigs = [
        { name: 'kusazuri_front', pos: [0, -0.04 * S, pelvisD * 0.52], rot: [-0.14, 0, 0], w: 0.16 * S * buildWidth, h: 0.15 * S },
        { name: 'kusazuri_back', pos: [0, -0.04 * S, -pelvisD * 0.52], rot: [0.16, Math.PI, 0], w: 0.18 * S * buildWidth, h: 0.16 * S },
        { name: 'kusazuri_r', pos: [-(pelvisW * 0.52), -0.03 * S, 0], rot: [0, -Math.PI * 0.5, -0.18], w: 0.15 * S, h: 0.15 * S }
    ];
    for (const tc of tassetConfigs) {
        const tGeo = bakeConvexEdgeHighlight(makeCurvedPatch(tc.w, tc.h, 0.016 * S, 1.8 / tc.w, 0.5 / tc.h, { oval: 0.35 }), 0.10);
        const tMesh = makeMesh(tc.name, tGeo, matArmor);
        tMesh.position.set(tc.pos[0], tc.pos[1], tc.pos[2]);
        tMesh.rotation.set(tc.rot[0], tc.rot[1], tc.rot[2]);
        trunk.hipsPivot.add(tMesh);
        tGeo.dispose();
    }

    // Torso Undersuit + 3 Conformed Garment Shells (Haori, Do Cuirass, Obi)
    const torsoMesh = markNamedPart(makeMesh('ronin_torso', torsoSpec.makeTorsoGeo(), matArmor));
    trunk.torsoPivot.add(torsoMesh);

    const haoriGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 40, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('ronin_haori', haoriGeo, matHaori)));
    haoriGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('cyber_do_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const obiGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('ronin_obi_belt', obiGeo, matLeather)));
    obiGeo.dispose();

    const obiBucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.004 * S);
    const obiBuckleGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.009 * S, 2, 2.5);
    const obiBuckle = makeMesh('obi_tech_buckle', obiBuckleGeo, matBrass);
    obiBuckle.position.set(obiBucklePos[0], obiBucklePos[1], obiBucklePos[2]);
    trunk.torsoPivot.add(obiBuckle);
    obiBuckleGeo.dispose();

    const obiCore = makeMesh('obi_buckle_led', makeRoundedBox(0.032 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.4), matGlow, false);
    obiCore.position.set(obiBucklePos[0], obiBucklePos[1], obiBucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(obiCore);

    // Chest Cyber Reactor Core (core_pivot)
    const chestFront = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(chestFront[1]), chestFront[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const coreHousingGeo = makeRecessedPanel(0.088 * S, 0.088 * S, 0.028 * S, 0.016 * S, 0.012 * S, 0.005 * S, { face: '+z' });
    const coreHousing = markNamedPart(makeMesh('chest_core_housing', coreHousingGeo, matMetal));
    coreHousing.position.set(0, 0, -0.006 * S);
    corePivot.add(coreHousing);
    coreHousingGeo.dispose();

    const coreOrbGeo = new THREE.OctahedronGeometry(0.024 * S, 1);
    const coreOrb = makeMesh('chest_core_orb', coreOrbGeo, matGlow, false);
    coreOrb.position.set(0, 0, 0.008 * S);
    corePivot.add(coreOrb);
    coreOrbGeo.dispose();

    // Hero Asymmetry 1: Diagonal Cyber Bandolier + Right Hip Data Pouch
    const strapGeo = makeTorsoConformedStrap(torsoSpec, [0.11 * S * buildWidth, L.torsoH * 0.90, 0.02 * S], [-0.13 * S * buildWidth, 0.12 * S, 0.02 * S], {
        mode: 'cross_chest', clearance: 0.036 * S, strapWidth: 0.034 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('cyber_bandolier_strap', strapGeo, matLeather));
    strapGeo.dispose();

    const pouchAnchor = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.42, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.084 * S, 0.072 * S, 0.012 * S, 2, 2.3);
    const dataPouch = makeMesh('hip_data_pouch_r', pouchGeo, matLeather);
    dataPouch.position.set(pouchAnchor[0], pouchAnchor[1], pouchAnchor[2]);
    trunk.torsoPivot.add(dataPouch);
    pouchGeo.dispose();

    const pouchClasp = makeMesh('hip_pouch_clasp_r', makeRoundedBox(0.016 * S, 0.024 * S, 0.032 * S, 0.004 * S, 2, 2.4), matBrass);
    pouchClasp.position.set(pouchAnchor[0] - 0.026 * S, pouchAnchor[1] + 0.012 * S, pouchAnchor[2]);
    trunk.torsoPivot.add(pouchClasp);

    // Hero Asymmetry 2: Dual Daisho Katana & Wakizashi Sheaths on Left Hip (+X)
    const sheathGroup = markNamedPart(makeGroup('dual_sheaths_assembly'));
    sheathGroup.position.set(pelvisW * 0.54, 0.05 * S, 0.02 * S);
    trunk.hipsPivot.add(sheathGroup);

    const frogGeo = makeRoundedBox(0.052 * S, 0.115 * S, 0.095 * S, 0.012 * S, 2, 2.4);
    const sheathFrog = makeMesh('sheath_mount_frog_l', frogGeo, matLeather);
    sheathFrog.position.set(-0.012 * S, 0, 0);
    sheathGroup.add(sheathFrog);
    frogGeo.dispose();

    const sheathSpecs = [
        {
            tag: 'katana', yOff: 0.036 * S, xOff: 0.024 * S, len: L.katanaSayaLen, rSaya: L.rKatanaSaya,
            tiltX: -0.26, hiltLen: 0.20 * S, tsubaR: 0.042 * S
        },
        {
            tag: 'wakizashi', yOff: -0.026 * S, xOff: 0.032 * S, len: L.wakiSayaLen, rSaya: L.rWakiSaya,
            tiltX: -0.14, hiltLen: 0.145 * S, tsubaR: 0.034 * S
        }
    ];

    for (const sp of sheathSpecs) {
        const sub = makeGroup(`sheath_${sp.tag}_root`);
        sub.position.set(sp.xOff, sp.yOff, 0);
        sub.rotation.set(sp.tiltX, 0.12, 0.08);
        sheathGroup.add(sub);

        const pts = [
            [0, 0, 0.16 * S],
            [0, -0.008 * S, -sp.len * 0.18],
            [0, 0.004 * S, -sp.len * 0.56],
            [0, 0.028 * S, -sp.len * 0.86]
        ];
        const sayaGeo = makeTaperedTube(pts, [sp.rSaya, sp.rSaya * 0.98, sp.rSaya * 0.92, sp.rSaya * 0.80], 18, 10, {
            profile: 'ribbon', aspect: 1.48, normalHint: [0, 1, 0]
        });
        sub.add(markNamedPart(makeMesh(`saya_${sp.tag}_body`, sayaGeo, matSaya)));
        sayaGeo.dispose();

        const koiguchiGeo = makeRoundedBox(sp.rSaya * 2.15, sp.rSaya * 3.15, 0.032 * S, 0.006 * S, 2, 2.4);
        const koiguchi = makeMesh(`saya_${sp.tag}_koiguchi`, koiguchiGeo, matBrass);
        koiguchi.position.set(0, 0, 0.16 * S);
        sub.add(koiguchi);
        koiguchiGeo.dispose();

        const ledRing = makeMesh(`saya_${sp.tag}_led`, makeRoundedBox(sp.rSaya * 2.25, sp.rSaya * 3.25, 0.012 * S, 0.003 * S, 2, 2.3), matGlow, false);
        ledRing.position.set(0, 0, 0.12 * S);
        sub.add(ledRing);

        const kojiriGeo = makeRoundedBox(sp.rSaya * 1.85, sp.rSaya * 2.65, 0.042 * S, 0.007 * S, 2, 2.4);
        const kojiri = makeMesh(`saya_${sp.tag}_kojiri`, kojiriGeo, matMetal);
        kojiri.position.set(0, 0.028 * S, -sp.len * 0.86);
        sub.add(kojiri);
        kojiriGeo.dispose();

        const tsubaGeo = new THREE.CylinderGeometry(sp.tsubaR, sp.tsubaR, 0.012 * S, 12);
        const tsuba = makeMesh(`hilt_${sp.tag}_tsuba`, tsubaGeo, matBrass);
        tsuba.rotation.x = Math.PI * 0.5;
        tsuba.position.set(0, 0, 0.184 * S);
        sub.add(tsuba);
        tsubaGeo.dispose();

        const hiltGeo = makeRoundedBox(sp.rSaya * 1.65, sp.rSaya * 2.35, sp.hiltLen, 0.007 * S, 2, 2.4);
        const hilt = makeMesh(`hilt_${sp.tag}_tsuka`, hiltGeo, matLeather);
        hilt.position.set(0, 0, 0.184 * S + sp.hiltLen * 0.5);
        sub.add(hilt);
        hiltGeo.dispose();

        const kashiraGeo = makeRoundedBox(sp.rSaya * 1.80, sp.rSaya * 2.50, 0.022 * S, 0.005 * S, 2, 2.4);
        const kashira = makeMesh(`hilt_${sp.tag}_kashira`, kashiraGeo, matMetal);
        kashira.position.set(0, 0, 0.184 * S + sp.hiltLen + 0.008 * S);
        sub.add(kashira);
        kashiraGeo.dispose();
    }

    // Back-View Hero Anchor: Cybernetic Spine Power-Pack + Clan Mon Emblem + Micro-Thrusters
    const packZ = -(L.torsoD * 0.5 + 0.036 * S);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const backPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.22 * S, 0.088 * S, 0.018 * S, 2, 2.3), 0.10);
    const backPackMesh = markNamedPart(makeMesh('cyber_spine_pack', backPackGeo, matArmor));
    backPackMesh.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(backPackMesh);
    backPackGeo.dispose();

    mountSurfaceDecal('ronin_clan_emblem', backPackMesh, matClanDecal, [0.108 * S, 0.108 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const spineFinGeo = makeRoundedBox(0.026 * S, 0.14 * S, 0.042 * S, 0.006 * S, 2, 2.4);
    const spineFin = makeMesh('spine_heatsink_fin', spineFinGeo, matMetal);
    spineFin.position.set(0, packY + 0.11 * S, packZ + 0.008 * S);
    trunk.upperTorsoHost.add(spineFin);
    spineFinGeo.dispose();

    const nozzlePts = [
        [0, 0], [0.026 * S, 0], [0.034 * S, 0.016 * S], [0.022 * S, 0.056 * S], [0, 0.056 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nGeo = makeLatheProfile(nozzlePts, 12);
        const nozzle = makeMesh(`back_thruster_${side}`, nGeo, matMetal);
        nozzle.position.set(sgn * 0.058 * S, packY - 0.105 * S, packZ - 0.014 * S);
        nozzle.rotation.set(0.32, 0, -sgn * 0.14);
        trunk.upperTorsoHost.add(nozzle);
        nGeo.dispose();

        const glowCap = makeMesh(`back_thruster_core_${side}`, new THREE.CylinderGeometry(0.018 * S, 0.016 * S, 0.012 * S, 10), matGlow, false);
        glowCap.position.set(sgn * 0.058 * S, packY - 0.108 * S, packZ - 0.016 * S);
        glowCap.rotation.set(0.32, 0, -sgn * 0.14);
        trunk.upperTorsoHost.add(glowCap);
    }

    // Flowing Ronin Scarf on Right Shoulder (Balances Left-Hip Dual Sheaths)
    buildHumanoidScarf(torsoSpec, trunk, matHaori, { scale: S, side: 'r', tasselMat: matBrass });

    // Neck & Cyber Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck, L.rNeck * 1.12, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarProfile = [
        [0, 0], [0.072 * S, 0], [0.088 * S, 0.024 * S], [0.082 * S, 0.052 * S], [0.068 * S, 0.052 * S], [0, 0.044 * S]
    ];
    const collarGeo = makeLatheProfile(collarProfile, 16);
    const cyberCollar = makeMesh('neck_cyber_collar', collarGeo, matArmor);
    cyberCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), 0);
    trunk.upperTorsoHost.add(cyberCollar);
    collarGeo.dispose();

    // Head, Eyes, Facial Morphs & Headgear Variants
    const headMesh = markNamedPart(makeMesh('ronin_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: glowHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    // Twin Cyber Ear Comms (Present in all headgear styles)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.008 * S);
        const earGeo = makeRoundedBox(0.028 * S, 0.068 * S, 0.056 * S, 0.008 * S, 2, 2.4);
        const earMesh = makeMesh(`cyber_ear_comm_${side}`, earGeo, matArmor);
        earMesh.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();

        const earLed = makeMesh(`cyber_ear_led_${side}`, makeRoundedBox(0.008 * S, 0.036 * S, 0.012 * S, 0.003 * S, 2, 2.2), matGlow, false);
        earLed.position.set(earPt[0] + sgn * 0.014 * S, L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(earLed);
    }

    if (headgearStyle === 'topknot_bare') {
        const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const monoPt = evalVinylHeadPoint(L.headH, 24, -4, 0.016 * S);
        const monoFrame = makeMesh('cyber_monocle_frame', makeRoundedBox(0.072 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.4), matMetal);
        monoFrame.position.set(monoPt[0], L.headH * 0.46 + monoPt[1], monoPt[2]);
        monoFrame.rotation.y = 0.36;
        trunk.headPivot.add(monoFrame);

        const monoLens = makeMesh('cyber_monocle_lens', makeRoundedBox(0.052 * S, 0.028 * S, 0.010 * S, 0.004 * S, 2, 2.3), matGlow, false);
        monoLens.position.set(monoPt[0] + 0.004 * S, L.headH * 0.46 + monoPt[1], monoPt[2] + 0.008 * S);
        monoLens.rotation.y = 0.36;
        trunk.headPivot.add(monoLens);
    } else if (headgearStyle === 'kasa_visor') {
        const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { underHelmet: true, claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const kasaPts = [
            [0, 0.01 * S], [0.16 * S, 0.01 * S], [0.36 * S, -0.055 * S], [0.375 * S, -0.042 * S],
            [0.362 * S, -0.028 * S], [0.18 * S, 0.075 * S], [0.06 * S, 0.142 * S], [0, 0.155 * S]
        ];
        const kasaGeo = makeLatheProfile(kasaPts, 24);
        const kasaMesh = markNamedPart(makeMesh('ronin_cyber_kasa', kasaGeo, matKasa));
        kasaMesh.position.set(0, L.headH * 0.85, 0);
        trunk.headPivot.add(kasaMesh);
        kasaGeo.dispose();

        const kasaFinial = makeMesh('kasa_brass_finial', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.036 * S, 0.028 * S], [0, 0.045 * S]], 12), matBrass);
        kasaFinial.position.set(0, L.headH * 0.85 + 0.145 * S, 0);
        trunk.headPivot.add(kasaFinial);

        const kasaRing = makeMesh('kasa_under_led', new THREE.TorusGeometry(0.24 * S, 0.007 * S, 8, 24), matGlow, false);
        kasaRing.rotation.x = Math.PI * 0.5;
        kasaRing.position.set(0, L.headH * 0.83, 0);
        trunk.headPivot.add(kasaRing);

        const goggleGeo = makeHelmetVisor(L.headH, {
            style: 'combat_helm', visorStyle: 'combat_goggle',
            faceOpenHalfWDeg: 56, faceTopElevDeg: 20, faceBotElevDeg: -10
        });
        const goggleMesh = markNamedPart(makeMesh('ronin_cyber_goggle', goggleGeo, matVisor));
        goggleMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(goggleMesh);
        goggleGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', faceOpenHalfWDeg: 54, faceTopElevDeg: 24, faceBotElevDeg: -18,
            browPeak: 0.18, napeFlare: 0.24, cheekDropDeg: 22
        };
        const kabutoGeo = makeHelmetShell(L.headH, helmCfg);
        const kabutoMesh = markNamedPart(makeMesh('cyber_kabuto_shell', kabutoGeo, matArmor));
        kabutoMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(kabutoMesh);
        kabutoGeo.dispose();

        const visorPivotOrigin = [0, 0.055 * S, 0.04 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
            visorPivotOrigin[0], L.headH * 0.46 + visorPivotOrigin[1], visorPivotOrigin[2]
        ], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
        });
        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored', pivotOrigin: visorPivotOrigin });
        const visorMesh = markNamedPart(makeMesh('cyber_kabuto_visor', visorGeo, matVisor));
        visorPivot.add(visorMesh);
        visorGeo.dispose();

        // Samurai Maedate V-Crest Horns
        const browPt = evalVinylHeadPoint(L.headH, 0, 34, 0.036 * S);
        const crestBase = makeMesh('kabuto_crest_mount', makeRoundedBox(0.056 * S, 0.048 * S, 0.028 * S, 0.008 * S, 2, 2.4), matBrass);
        crestBase.position.set(0, L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(crestBase);

        for (const sgn of [-1, 1]) {
            const hornPts = [
                [sgn * 0.015 * S, 0, 0],
                [sgn * 0.095 * S, 0.065 * S, 0.012 * S],
                [sgn * 0.165 * S, 0.165 * S, -0.010 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.020 * S, 0.016 * S, 0.005 * S], 12, 8, {
                profile: 'blade_lock', widthHint: [0, 0, 1]
            });
            const hornMesh = makeMesh(`kabuto_maedate_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBrass);
            hornMesh.position.set(0, L.headH * 0.46 + browPt[1] + 0.010 * S, browPt[2] + 0.006 * S);
            trunk.headPivot.add(hornMesh);
            hornGeo.dispose();
        }
    }

    // Skinned Arms (Left: Haori Sleeve + Bracer | Right: Cybernetic Prosthetic Arm) + Sode Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isCyberArm = side === 'r';
        const arm = makeSkinnedLimb(`arm_${side}`, isCyberArm ? matArmor : matHaori, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, cuffGeo, isCyberArm ? matMetal : matArmor));
        cuffGeo.dispose();

        if (isCyberArm) {
            const servoRing = makeMesh('cyber_elbow_servo_r', new THREE.TorusGeometry(0.052 * S, 0.008 * S, 8, 16), matGlow, false);
            servoRing.rotation.x = Math.PI * 0.5;
            servoRing.position.set(0, -0.015 * S, 0);
            arm.lowerAttachFrame.add(servoRing);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, isCyberArm ? matArmor : matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const lamellaCount = pauldronsTier >= 3 ? 3 : 2;
            const pW = 0.135 * S * (0.88 + pauldronsTier * 0.08);
            for (let li = 0; li < lamellaCount; li++) {
                const lGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * (1 - li * 0.06), 0.072 * S, 0.016 * S, 2.6 / pW, 1.2 / (0.072 * S), { oval: 0.45 }), 0.10);
                const lMesh = makeMesh(`sode_${side}_${li + 1}`, lGeo, li === 0 ? matArmor : matMetal);
                lMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * (0.38 + li * 0.14));
                lMesh.position.set(sgn * (pW * 0.34 + li * 0.018 * S), 0.024 * S - li * 0.044 * S, 0);
                pPivot.add(lMesh);
                lGeo.dispose();
            }
            if (pauldronsTier >= 3) {
                const sodeLed = makeMesh(`sode_led_${side}`, makeRoundedBox(0.016 * S, 0.056 * S, 0.018 * S, 0.004 * S, 2, 2.2), matGlow, false);
                sodeLed.position.set(sgn * (pW * 0.48), 0.020 * S, 0);
                pPivot.add(sodeLed);
            }
        }
    }

    // Skinned Legs + Armored Suneate Greaves + Cyber-Tabi Boots
    const legLimitScale = pauldronsTier >= 3 ? 0.78 : roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matArmor, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-42 * legLimitScale), Math.round(42 * legLimitScale)], z: [-18, 18] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, { clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`suneate_greave_${side}`, greaveGeo, matMetal));
        greaveGeo.dispose();

        const kneeGeo = makeRoundedBox(0.072 * S, 0.066 * S, 0.036 * S, 0.012 * S, 2, 2.4);
        const kneeGuard = makeMesh(`knee_poleyn_${side}`, kneeGeo, matBrass);
        kneeGuard.position.set(0, -0.015 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matArmor, sole: matLeather, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S
        });
    }

    // Standard & Role-Driven Hardware Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.56, 0.05 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.torsoH * 0.92), -0.04 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('thruster_fx', trunk.upperTorsoHost, [0, packY - 0.11 * S, packZ - 0.02 * S], [0.32, Math.PI, 0], {
        accepts: ['vfx_thruster']
    });

    // Analytical Physics Colliders
    addAutoCollider(animGroup, { name: 'col_ronin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(sheathGroup, { name: 'col_dual_sheaths', type: 'box', parentNode: trunk.hipsPivot, layer: 'equipment' });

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