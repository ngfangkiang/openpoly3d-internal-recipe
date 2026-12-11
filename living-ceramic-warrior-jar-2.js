// Asset: living_ceramic_warrior_jar | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Vinyl Chibi Ceramic Warrior Jar

export const meta = {
    id: 'living_ceramic_warrior_jar',
    name: 'Living Ceramic Warrior Jar',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'warrior', 'ceramic', 'jar', 'golem', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_iron', options: ['terracotta_iron', 'celadon_jade', 'obsidian_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.90, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'wax_seal', options: ['wax_seal', 'kabuto_crest', 'iron_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Fist Jar', values: { colorway: 'terracotta_iron', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'wax_seal', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Clay Jarling', values: { colorway: 'terracotta_iron', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'wax_seal', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Great Champion Jar', values: { colorway: 'celadon_jade', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'kabuto_crest', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Ember Spirit Jar', values: { colorway: 'obsidian_ember', accentColor: '#FF7A1A', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'iron_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Shogun Jar', values: { colorway: 'celadon_jade', accentColor: '#D4A24C', buildWidth: 1.02, pauldronsTier: 3, headgearStyle: 'kabuto_crest', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['warrior_jar_greatclub', 'ceramic_kintsugi_shield', 'ancient_kiln_brazier', 'living_jar_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeSmoothBlob, makeVinylHead, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeBonePivot, snapToSurface, registerJoint, registerStyleUpdater,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_iron', 'celadon_jade', 'obsidian_ember'], 'terracotta_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['wax_seal', 'kabuto_crest', 'iron_crown'], 'wax_seal');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        terracotta_iron: {
            clay: '#B86744', clayMatte: '#8F4D32', wax: '#B82E3A',
            leather: '#5A3A22', metal: '#5E6672', rope: '#C8A776', accent: '#E6B24C'
        },
        celadon_jade: {
            clay: '#6E9B8C', clayMatte: '#4F7468', wax: '#C93B4B',
            leather: '#4B3626', metal: '#C8A252', rope: '#D8C298', accent: '#52E5B8'
        },
        obsidian_ember: {
            clay: '#383B45', clayMatte: '#272932', wax: '#9E2A2B',
            leather: '#352720', metal: '#76808E', rope: '#8A745A', accent: '#FF7A1A'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.terracotta_iron;
    const accentHex = resolveHex(accentColor, pal.accent);

    const rBelly = 0.295 * S * buildWidth;
    const torsoH = 0.64 * S;
    const jarStations = [
        [0.00, 0.54],
        [0.10, 0.72],
        [0.26, 0.92],
        [0.46, 1.00],
        [0.64, 0.91],
        [0.78, 0.75],
        [0.89, 0.58],
        [0.95, 0.62],
        [1.00, 0.67]
    ];

    const evalJarR = (yVal) => {
        const u = clamp(yVal / Math.max(0.001, torsoH), 0, 1, 0);
        for (let i = 0; i < jarStations.length - 1; i++) {
            const [u0, f0] = jarStations[i];
            const [u1, f1] = jarStations[i + 1];
            if (u <= u1) {
                const t = (u - u0) / Math.max(0.0001, u1 - u0);
                return rBelly * (f0 + (f1 - f0) * t);
            }
        }
        return rBelly * jarStations[jarStations.length - 1][1];
    };

    const shoulderLocalY = torsoH * 0.62;
    const shoulderHalfW = evalJarR(shoulderLocalY) + 0.016 * S;

    const L = strictLayout({
        S,
        headH: 0.40 * S,
        headRx: 0.21 * S,
        headRz: 0.198 * S,
        torsoH,
        rBelly,
        torsoW: rBelly * 2,
        torsoD: rBelly * 2,
        hipY: 0.55 * S,
        torsoLocalY: 0.05 * S,
        chestLocalY: 0.28 * S,
        neckLocalY: torsoH + 0.01 * S,
        shoulderLocalY,
        shoulderHalfW,
        upperArmLen: 0.26 * S,
        lowerArmLen: 0.24 * S,
        hipSpreadX: Math.max(0.105 * S, rBelly * 0.40),
        upperLegLen: 0.25 * S,
        lowerLegLen: 0.25 * S,
        soleH: 0.044 * S
    });

    const matClayBody = makeMat('mat_jar_clay', 'primary_surface', {
        color: pal.clay, roughness: 0.44, metalness: 0.04, microKind: 'stone',
        hdrClearcoat: 0.28, hdrClearcoatRoughness: 0.35
    });
    const matClayMatte = makeMat('mat_jar_clay_matte', 'stone_mineral', {
        color: pal.clayMatte, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matWaxSeal = makeMat('mat_jar_wax', 'cloth_accent', {
        color: pal.wax, roughness: 0.36, metalness: 0.04, clearcoat: 0.24, clearcoatRoughness: 0.30
    });
    const matLeather = makeMat('mat_jar_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_jar_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32
    });
    const matRope = makeMat('mat_jar_rope', 'wood_natural', {
        color: pal.rope, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
    });
    const matGoldEmber = makeMat('mat_jar_kintsugi', 'emissive_core', {
        color: accentHex, roughness: 0.16, metalness: 0.48, hdrMetalness: 0.85,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matSole = makeMat('mat_jar_sole', 'secondary_trim', {
        color: '#2B2E36', roughness: 0.88, metalness: 0.05, microKind: 'rubber'
    });

    const decalCrestMat = makeCanvasDecal('decal_warrior_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#3B2820';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rOuter * 0.34, cy + Math.sin(a) * rOuter * 0.34);
            ctx.lineTo(cx + Math.cos(a) * rOuter * 0.72, cy + Math.sin(a) * rOuter * 0.72);
            ctx.stroke();
        }
        ctx.fillStyle = '#E6B24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.24, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.38,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.08,
        nightEmissive: accentHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const decalKilnMat = makeCanvasDecal('decal_kiln_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#523222';
        ctx.fillRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.14, h * 0.14, w * 0.72, h * 0.72);
        ctx.fillStyle = '#E8C57B';
        ctx.font = `bold ${Math.round(w * 0.24)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('JAR', w * 0.5, h * 0.42, w * 0.62);
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.fillText('KILN IV', w * 0.5, h * 0.68, w * 0.62);
    }, { size: 256, roughness: 0.64, metalness: 0.15 });

    const decalWaxSealMat = makeCanvasDecal('decal_wax_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#8C1D28';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C166';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.lineTo(cx, cy + r * 0.52);
        ctx.moveTo(cx - r * 0.34, cy - r * 0.12);
        ctx.lineTo(cx, cy - r * 0.42);
        ctx.lineTo(cx + r * 0.34, cy - r * 0.12);
        ctx.moveTo(cx - r * 0.28, cy + r * 0.16);
        ctx.lineTo(cx, cy - r * 0.08);
        ctx.lineTo(cx + r * 0.28, cy + r * 0.16);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_iron;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_jar_clay) matByName.mat_jar_clay.color.set(p.clay);
        if (matByName.mat_jar_clay_matte) matByName.mat_jar_clay_matte.color.set(p.clayMatte);
        if (matByName.mat_jar_wax) matByName.mat_jar_wax.color.set(p.wax);
        if (matByName.mat_jar_leather) matByName.mat_jar_leather.color.set(p.leather);
        if (matByName.mat_jar_metal) matByName.mat_jar_metal.color.set(p.metal);
        if (matByName.mat_jar_rope) matByName.mat_jar_rope.color.set(p.rope);
        if (matByName.mat_jar_kintsugi) {
            matByName.mat_jar_kintsugi.color.set(g);
            setDayEmissive(matByName.mat_jar_kintsugi, g, 0.18);
            setNightEmissive(matByName.mat_jar_kintsugi, g, 1.35);
        }
        if (matByName.decal_warrior_crest) {
            setDayEmissive(matByName.decal_warrior_crest, g, 0.08);
            setNightEmissive(matByName.decal_warrior_crest, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.rBelly, chestRz: L.rBelly });

    const rFootBot = evalJarR(0) * 0.92;
    const pelvisProfile = [
        [0, -0.055 * S],
        [rFootBot * 0.72, -0.055 * S],
        [rFootBot * 0.98, -0.025 * S],
        [rFootBot * 1.08, 0.025 * S],
        [rFootBot * 1.02, 0.085 * S],
        [0, 0.085 * S]
    ];
    const pelvisGeo = makeLatheProfile(pelvisProfile, 24);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matClayMatte));
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const footRingGeo = makeLatheProfile([
        [0, -0.025 * S],
        [rFootBot * 1.12, -0.025 * S],
        [rFootBot * 1.16, 0.004 * S],
        [rFootBot * 1.12, 0.032 * S],
        [0, 0.032 * S]
    ], 24);
    trunk.hipsPivot.add(makeMesh('jar_foot_ring', footRingGeo, matMetal));
    footRingGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipSocketGeo = makeRoundedBox(0.115 * S, 0.075 * S, 0.115 * S, 0.026 * S, 2, 2.4);
        const hipSocket = makeMesh(`jar_hip_socket_${side}`, hipSocketGeo, matMetal);
        hipSocket.position.set(sgn * L.hipSpreadX, -0.015 * S, 0);
        trunk.hipsPivot.add(hipSocket);
        hipSocketGeo.dispose();
    }

    const jarProfile = [[0, -0.02 * S]];
    for (const [u, frac] of jarStations) {
        jarProfile.push([L.rBelly * frac, u * L.torsoH]);
    }
    jarProfile.push([0, L.torsoH]);
    const jarGeo = makeLatheProfile(jarProfile, 28);
    const jarMesh = markNamedPart(makeMesh('char_torso', jarGeo, matClayBody));
    trunk.torsoPivot.add(jarMesh);
    jarGeo.dispose();

    const rRim = evalJarR(L.torsoH);
    const rimLipGeo = makeLatheProfile([
        [0, L.torsoH - 0.045 * S],
        [rRim * 1.02, L.torsoH - 0.045 * S],
        [rRim * 1.11, L.torsoH - 0.015 * S],
        [rRim * 1.08, L.torsoH + 0.024 * S],
        [rRim * 0.92, L.torsoH + 0.030 * S],
        [0, L.torsoH + 0.030 * S]
    ], 26);
    const rimLip = markNamedPart(makeMesh('jar_rim_lip', rimLipGeo, matClayMatte));
    rimLip.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(rimLip);
    rimLipGeo.dispose();

    const bandSpecs = [
        { name: 'jar_band_lower', y: L.torsoH * 0.24, h: 0.034 * S, mat: matMetal, out: 0.010 * S },
        { name: 'jar_band_mid', y: L.torsoH * 0.46, h: 0.042 * S, mat: matClayMatte, out: 0.012 * S },
        { name: 'jar_band_upper', y: L.torsoH * 0.74, h: 0.034 * S, mat: matMetal, out: 0.010 * S }
    ];
    for (const b of bandSpecs) {
        const rB = evalJarR(b.y);
        const bGeo = makeLatheProfile([
            [0, b.y - b.h * 0.5],
            [rB + b.out * 0.4, b.y - b.h * 0.5],
            [rB + b.out, b.y - b.h * 0.2],
            [rB + b.out, b.y + b.h * 0.2],
            [rB + b.out * 0.4, b.y + b.h * 0.5],
            [0, b.y + b.h * 0.5]
        ], 26);
        const bMesh = makeMesh(b.name, bGeo, b.mat);
        trunk.torsoPivot.add(bMesh);
        bGeo.dispose();
    }

    const medY = L.torsoH * 0.50;
    const medZ = evalJarR(medY) + 0.008 * S;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [0.088 * S, -0.014 * S],
        [0.094 * S, 0.004 * S],
        [0.082 * S, 0.016 * S],
        [0, 0.016 * S]
    ], 20), 0.14);
    const medMesh = markNamedPart(makeMesh('jar_front_medallion', medGeo, matMetal));
    medMesh.rotation.x = Math.PI * 0.5;
    medMesh.position.set(0, trunk.toUpperTorsoY(medY), medZ);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal('decal_warrior_crest', medMesh, decalCrestMat, [0.142 * S, 0.142 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: trunk.upperTorsoHost
    });

    const sashPts = [];
    for (let i = 0; i <= 16; i++) {
        const t = i / 16;
        const ang = -0.55 + t * Math.PI * 2.0;
        const yS = L.torsoH * (0.34 + 0.34 * Math.sin(ang + 0.4));
        const rS = evalJarR(yS) + 0.016 * S;
        sashPts.push([Math.sin(ang) * rS, yS, Math.cos(ang) * rS]);
    }
    const sashGeo = makeTaperedTube(sashPts, 0.018 * S, 24, 8, { profile: 'strap', aspect: 0.55, closed: true });
    trunk.torsoPivot.add(markNamedPart(makeMesh('jar_warrior_sash', sashGeo, matRope)));
    sashGeo.dispose();

    const pouchY = L.torsoH * 0.31;
    const pouchAng = -Math.PI * 0.34;
    const rPouch = evalJarR(pouchY) + 0.014 * S;
    const pouchGroup = makeRoundedBox(0.092 * S, 0.105 * S, 0.056 * S, 0.016 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('jar_side_pouch', pouchGroup, matLeather));
    pouchMesh.position.set(Math.sin(pouchAng) * rPouch, pouchY, Math.cos(pouchAng) * rPouch);
    pouchMesh.rotation.y = pouchAng;
    trunk.torsoPivot.add(pouchMesh);
    pouchGroup.dispose();

    const flapGeo = makeRoundedBox(0.098 * S, 0.044 * S, 0.062 * S, 0.010 * S, 2, 2.3);
    const flapMesh = makeMesh('jar_pouch_flap', flapGeo, matWaxSeal);
    flapMesh.position.set(Math.sin(pouchAng) * (rPouch + 0.006 * S), pouchY + 0.036 * S, Math.cos(pouchAng) * (rPouch + 0.006 * S));
    flapMesh.rotation.y = pouchAng;
    trunk.torsoPivot.add(flapMesh);
    flapGeo.dispose();

    const claspGeo = makeRoundedBox(0.024 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, 2.5);
    const claspMesh = makeMesh('jar_pouch_clasp', claspGeo, matMetal, false);
    claspMesh.position.set(Math.sin(pouchAng) * (rPouch + 0.032 * S), pouchY + 0.014 * S, Math.cos(pouchAng) * (rPouch + 0.032 * S));
    claspMesh.rotation.y = pouchAng;
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    const patchY = L.torsoH * 0.66;
    const patchAng = Math.PI * 0.24;
    const rPatch = evalJarR(patchY) + 0.006 * S;
    const patchGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.095 * S, 0.075 * S, 0.014 * S, 2.6, 1.4, { oval: 0.35 }), 0.14);
    const patchMesh = markNamedPart(makeMesh('jar_repair_plate', patchGeo, matMetal));
    patchMesh.position.set(Math.sin(patchAng) * rPatch, trunk.toUpperTorsoY(patchY), Math.cos(patchAng) * rPatch);
    patchMesh.rotation.y = patchAng;
    trunk.upperTorsoHost.add(patchMesh);
    patchGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const sx = i % 2 === 0 ? -1 : 1;
        const sy = i < 2 ? -1 : 1;
        const rA = patchAng + sx * 0.11;
        const rY = patchY + sy * 0.020 * S;
        const rRad = evalJarR(rY) + 0.014 * S;
        const rivGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        const riv = makeMesh(`jar_repair_rivet_${i}`, rivGeo, matGoldEmber, false);
        riv.position.set(Math.sin(rA) * rRad, trunk.toUpperTorsoY(rY), Math.cos(rA) * rRad);
        trunk.upperTorsoHost.add(riv);
        rivGeo.dispose();
    }

    const veinSpecs = [
        { name: 'kintsugi_vein_front', pts: [[0.32, 0.72], [0.22, 0.61], [0.29, 0.50], [0.18, 0.37], [0.25, 0.26]] },
        { name: 'kintsugi_vein_side', pts: [[-0.58, 0.68], [-0.48, 0.56], [-0.55, 0.44], [-0.44, 0.33]] },
        { name: 'kintsugi_vein_back', pts: [[2.72, 0.70], [2.88, 0.58], [2.78, 0.44], [2.95, 0.31]] }
    ];
    for (const v of veinSpecs) {
        const worldPts = v.pts.map(([ang, uY]) => {
            const yV = uY * L.torsoH;
            const rV = evalJarR(yV) + 0.005 * S;
            return [Math.sin(ang) * rV, yV, Math.cos(ang) * rV];
        });
        const vGeo = makeTaperedTube(worldPts, [0.0055 * S, 0.008 * S, 0.007 * S, 0.005 * S], 14, 6);
        trunk.torsoPivot.add(makeMesh(v.name, vGeo, matGoldEmber, false));
        vGeo.dispose();
    }

    const backPlaqueY = L.torsoH * 0.48;
    const backPlaqueZ = -(evalJarR(backPlaqueY) + 0.006 * S);
    const backPlaqueGeo = makeRoundedBox(0.13 * S, 0.13 * S, 0.022 * S, 0.008 * S, 2, 2.3);
    const backPlaque = markNamedPart(makeMesh('jar_kiln_plaque', backPlaqueGeo, matClayMatte));
    backPlaque.position.set(0, trunk.toUpperTorsoY(backPlaqueY), backPlaqueZ);
    trunk.upperTorsoHost.add(backPlaque);
    backPlaqueGeo.dispose();

    mountSurfaceDecal('decal_kiln_stamp', backPlaque, decalKilnMat, [0.105 * S, 0.105 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: trunk.upperTorsoHost
    });

    const lugY = L.torsoH * 0.68;
    const rLugBase = evalJarR(lugY);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const lugAng = Math.PI - sgn * 0.58;
        const lx = Math.sin(lugAng) * (rLugBase + 0.012 * S);
        const lz = Math.cos(lugAng) * (rLugBase + 0.012 * S);
        const lugGeo = makeRoundedBox(0.044 * S, 0.068 * S, 0.044 * S, 0.012 * S, 2, 2.3);
        const lug = makeMesh(`jar_lug_${side}`, lugGeo, matClayMatte);
        lug.position.set(lx, trunk.toUpperTorsoY(lugY), lz);
        lug.rotation.y = lugAng;
        trunk.upperTorsoHost.add(lug);
        lugGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.032 * S, 0.0085 * S, 8, 16);
        const ring = makeMesh(`jar_ring_${side}`, ringGeo, matMetal);
        ring.position.set(Math.sin(lugAng) * (rLugBase + 0.036 * S), trunk.toUpperTorsoY(lugY - 0.022 * S), Math.cos(lugAng) * (rLugBase + 0.036 * S));
        ring.rotation.y = lugAng;
        trunk.upperTorsoHost.add(ring);
        ringGeo.dispose();
    }

    const knotY = L.torsoH * 0.34;
    const knotZ = -(evalJarR(knotY) + 0.018 * S);
    const knotGeo = makeSmoothBlob(0.038 * S, { scaleX: 1.25, scaleY: 0.85, scaleZ: 0.85, amp: 0.08, seed: 17 });
    const knotMesh = makeMesh('jar_back_knot', knotGeo, matRope);
    knotMesh.position.set(0, knotY, knotZ);
    trunk.torsoPivot.add(knotMesh);
    knotGeo.dispose();

    const tasselPivot = makeBonePivot('tassel_pivot', trunk.torsoPivot, [0, knotY - 0.01 * S, knotZ - 0.012 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 45], y: [-25, 25], z: [-25, 25] }
    });
    const tasselRig = makeSkinnedTube('jar_back_tassel', [
        [0, 0, 0],
        [0, -0.09 * S, -0.024 * S],
        [0, -0.18 * S, -0.044 * S],
        [0, -0.26 * S, -0.052 * S]
    ], [0.014 * S, 0.016 * S, 0.024 * S, 0.012 * S], matWaxSeal, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, tubularSeg: 12, radialSeg: 8
    });
    const bellGeo = makeLatheProfile([
        [0, -0.022 * S],
        [0.018 * S, -0.022 * S],
        [0.022 * S, 0.004 * S],
        [0.012 * S, 0.020 * S],
        [0, 0.020 * S]
    ], 12);
    const bellMesh = makeMesh('jar_tassel_bell', bellGeo, matMetal);
    bellMesh.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
    tasselRig.tipBone.add(bellMesh);
    bellGeo.dispose();

    const rNeck = Math.max(0.082 * S, evalJarR(L.torsoH * 0.90) * 0.54);
    const neckGeo = new THREE.CylinderGeometry(rNeck * 0.96, rNeck * 1.04, 0.13 * S, 16);
    const neckMesh = makeMesh('neck_column', neckGeo, matClayMatte);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matClayBody));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: accentHex, highlightStyle: 'anime_dual',
            showLash: false, showEyelid: true, eyelidColor: pal.clay, skinMat: matClayBody
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matClayBody, lip: matClayMatte }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: roleProfile.mouthStyle === 'none' ? 'stoic_line' : 'stoic_line'
    });

    const lidCapGeo = makeLatheProfile([
        [0, L.headH * 0.56],
        [L.headRx * 1.08, L.headH * 0.56],
        [L.headRx * 1.18, L.headH * 0.64],
        [L.headRx * 1.14, L.headH * 0.78],
        [L.headRx * 0.86, L.headH * 0.92],
        [L.headRx * 0.42, L.headH * 0.97],
        [0, L.headH * 0.98]
    ], 24);
    trunk.headPivot.add(markNamedPart(makeMesh('lid_wax_cap', lidCapGeo, matWaxSeal)));
    lidCapGeo.dispose();

    const dripAngles = [42, 92, 145, -42, -92, -145];
    for (let i = 0; i < dripAngles.length; i++) {
        const rad = (dripAngles[i] * Math.PI) / 180;
        const dripLen = (0.048 + (i % 3) * 0.016) * S;
        const dGeo = makeSmoothBlob(0.022 * S, { scaleX: 0.95, scaleY: dripLen / (0.022 * S), scaleZ: 0.85, amp: 0.09, seed: 31 + i });
        const drip = makeMesh(`lid_wax_drip_${i}`, dGeo, matWaxSeal);
        drip.position.set(
            Math.sin(rad) * L.headRx * 1.12,
            L.headH * 0.58 - dripLen * 0.35,
            Math.cos(rad) * L.headRz * 1.12
        );
        trunk.headPivot.add(drip);
        dGeo.dispose();
    }

    if (headgearStyle === 'wax_seal') {
        const stampGeo = makeLatheProfile([
            [0, L.headH * 0.95],
            [0.088 * S, L.headH * 0.95],
            [0.092 * S, L.headH * 0.99],
            [0.082 * S, L.headH * 1.02],
            [0, L.headH * 1.02]
        ], 20);
        const stampMesh = markNamedPart(makeMesh('lid_wax_stamp', stampGeo, matWaxSeal));
        trunk.headPivot.add(stampMesh);
        stampGeo.dispose();

        mountSurfaceDecal('decal_lid_seal', stampMesh, decalWaxSealMat, [0.145 * S, 0.145 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: trunk.headPivot
        });

        const loopGeo = new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 16);
        const loopMesh = makeMesh('lid_cord_loop', loopGeo, matRope);
        loopMesh.position.set(0, L.headH * 1.03, -0.055 * S);
        loopMesh.rotation.x = 0.45;
        trunk.headPivot.add(loopMesh);
        loopGeo.dispose();
    } else if (headgearStyle === 'kabuto_crest') {
        const bossGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.044 * S, 0.014 * S, 2, 2.5);
        const boss = markNamedPart(makeMesh('lid_crest_boss', bossGeo, matGoldEmber));
        boss.position.set(0, L.headH * 0.84, L.headRz * 1.02);
        trunk.headPivot.add(boss);
        bossGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [sgn * 0.020 * S, L.headH * 0.85, L.headRz * 1.01],
                [sgn * 0.115 * S, L.headH * 0.98, L.headRz * 0.96],
                [sgn * 0.165 * S, L.headH * 1.15, L.headRz * 0.82],
                [sgn * 0.135 * S, L.headH * 1.26, L.headRz * 0.72]
            ], [0.022 * S, 0.020 * S, 0.014 * S, 0.004 * S], 14, 8, { profile: 'blade_lock', widthHint: [0, 0, 1] }), 0.16);
            trunk.headPivot.add(makeMesh(`lid_crest_${side}`, hornGeo, matGoldEmber));
            hornGeo.dispose();
        }
    } else {
        const crownBandGeo = makeLatheProfile([
            [0, L.headH * 0.76],
            [L.headRx * 1.12, L.headH * 0.76],
            [L.headRx * 1.16, L.headH * 0.84],
            [L.headRx * 1.12, L.headH * 0.91],
            [0, L.headH * 0.91]
        ], 20);
        trunk.headPivot.add(markNamedPart(makeMesh('lid_iron_crown', crownBandGeo, matMetal)));
        crownBandGeo.dispose();

        const mountGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.056 * S, 0.012 * S, 2, 2.4);
        const mountMesh = makeMesh('lid_ring_mount', mountGeo, matMetal);
        mountMesh.position.set(0, L.headH * 0.99, 0);
        trunk.headPivot.add(mountMesh);
        mountGeo.dispose();

        const pullGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 18);
        const pullMesh = makeMesh('lid_ring_pull', pullGeo, matGoldEmber);
        pullMesh.position.set(0, L.headH * 1.055, 0);
        trunk.headPivot.add(pullMesh);
        pullGeo.dispose();
    }

    const armorLimitScale = pauldronsTier >= 3 ? 0.78 : 0.88;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const collarGeo = makeLatheProfile([
            [0, -0.025 * S],
            [0.088 * S, -0.025 * S],
            [0.095 * S, 0.012 * S],
            [0.082 * S, 0.042 * S],
            [0, 0.042 * S]
        ], 16);
        const collar = makeMesh(`shoulder_collar_${side}`, collarGeo, matMetal);
        collar.rotation.z = -sgn * Math.PI * 0.5;
        collar.position.set(sgn * (L.shoulderHalfW - 0.024 * S), trunk.toUpperTorsoY(L.shoulderLocalY), 0);
        trunk.upperTorsoHost.add(collar);
        collarGeo.dispose();

        const arm = makeSkinnedLimb(`arm_${side}`, matClayMatte, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.052 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, yStartFrac: 0.14, yEndFrac: 0.90
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matMetal)));
        bracerGeo.dispose();

        const bandGeo = makeConformedLimbCuff(arm, {
            clearance: 0.022 * S, flareTop: 0.004 * S, flareBot: 0.004 * S, yStartFrac: 0.42, yEndFrac: 0.62
        });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_band_${side}`, bandGeo, matLeather));
        bandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matClayMatte, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.044 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.145 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.155 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.5 / Math.max(0.05, 0.155 * S), { oval: 0.68 }),
                0.14
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matClayBody));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(
                    makeCurvedPatch(pW * 0.92, 0.11 * S, 0.018 * S, 2.5 / Math.max(0.05, pW * 0.92), 1.4 / Math.max(0.05, 0.11 * S), { oval: 0.55 }),
                    0.12
                );
                const subMesh = makeMesh(`pauldron_lower_${side}`, subGeo, matMetal);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                subMesh.position.set(sgn * (pW * 0.48), -0.028 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matClayMatte, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-Math.round(35 * armorLimitScale), Math.round(35 * armorLimitScale)], z: [-18, 18] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S, yStartFrac: 0.12, yEndFrac: 0.84
        });
        leg.lowerAttachFrame.add(makeMesh(`greave_${side}`, greaveGeo, matMetal));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.58), -(evalJarR(L.torsoH * 0.58) + 0.022 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.rBelly * 0.68, 0.04 * S, -0.04 * S], [0, 0, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_warrior_jar_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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