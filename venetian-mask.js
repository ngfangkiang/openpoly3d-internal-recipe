// Asset: venetian_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'venetian_mask',
    name: 'Venetian Masquerade Mask',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y', hairOcclusion: 'none' },
    affordances: ['equippable_face', 'foldable_temples', 'decorative_plume'],
    sceneTags: ['mask', 'venetian', 'masquerade', 'face_wear', 'wearable', 'carnival', 'renaissance'],
    region: ['venice', 'italy'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_gilded', options: ['royal_gilded', 'crimson_velvet', 'midnight_sapphire'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.2, step: 0.05 },
        wingFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasPlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Carnival', values: { colorway: 'royal_gilded', fitClearance: 1.0, wingFlare: 1.0, foldAmount: 0.0, hasPlume: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Domino Half-Mask', values: { colorway: 'crimson_velvet', fitClearance: 0.95, wingFlare: 0.85, foldAmount: 0.8, hasPlume: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Doge Plume', values: { colorway: 'royal_gilded', fitClearance: 1.15, wingFlare: 1.25, foldAmount: 0.0, hasPlume: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Masquerade', values: { colorway: 'midnight_sapphire', fitClearance: 1.05, wingFlare: 1.1, foldAmount: 0.2, hasPlume: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Opera Mask', values: { colorway: 'crimson_velvet', fitClearance: 1.0, wingFlare: 1.15, foldAmount: 0.4, hasPlume: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['venetian_feather_fan', 'masquerade_velvet_cape', 'baroque_tricorne_hat', 'gilded_opera_glasses'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeFaceted, makeFeatherGeo, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_gilded', 'crimson_velvet', 'midnight_sapphire'], 'royal_gilded');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.2, 1.0);
    const wingFlare = clamp(options.wingFlare, 0.85, 1.25, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasPlume = options.hasPlume !== undefined ? Boolean(options.hasPlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, wingFlare, foldAmount, hasPlume, nightMode, scale: S });

    const PALETTES = {
        royal_gilded: {
            shell: '#FFF6E5', liner: '#6E1F2E', gold: '#D4A24C',
            plume: '#1F7A7A', plumeTip: '#C93B4B', gem: '#FF3B6B', pearl: '#FFF6E5'
        },
        crimson_velvet: {
            shell: '#9E1F32', liner: '#2B2529', gold: '#CFA04B',
            plume: '#FFF6E5', plumeTip: '#D4A24C', gem: '#FF9E2C', pearl: '#FFF6E5'
        },
        midnight_sapphire: {
            shell: '#1E3568', liner: '#2B2142', gold: '#B8C4D0',
            plume: '#2F6FD6', plumeTip: '#5CC8FF', gem: '#00E5FF', pearl: '#EEF5FB'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_gilded;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { headH: 0.42, fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const templeHalfW = Math.max(0.118 * S, (clr.templeHalfW || 0.125) * S);
    const templeLen = Math.max(0.165 * S, (clr.templeLen || 0.185) * S);
    const bridgeZ = Math.max(0.016 * S, (clr.bridgeZ || 0.018) * S);
    const faceCurv = 2.65 / Math.max(0.5, S);

    const L = strictLayout({
        S,
        templeHalfW,
        templeLen,
        bridgeZ,
        faceCurv,
        wingHalfW: templeHalfW * (1.04 + (wingFlare - 1.0) * 0.42),
        browY: 0.044 * S,
        cheekY: -0.036 * S,
        eyeCenterX: templeHalfW * 0.44,
        eyeCenterY: 0.005 * S,
        eyeRx: templeHalfW * 0.255,
        eyeRy: 0.022 * S,
        hingeY: 0.012 * S,
        hingeZ: bridgeZ - faceCurv * templeHalfW * templeHalfW - 0.006 * S,
        rBrooch: 0.022 * S,
        rGem: 0.015 * S,
        rPearl: 0.0065 * S,
        rRim: 0.0042 * S,
        foldRad: foldAmount * (Math.PI * 0.43)
    });

    const evalFaceZ = (x) => L.bridgeZ - L.faceCurv * x * x;

    const matShell = makeMat('mat_mask_porcelain', 'primary_surface', {
        color: pal.shell, roughness: 0.40, metalness: 0.04, clearcoat: 0.32, clearcoatRoughness: 0.22
    });
    const matLiner = makeMat('mat_velvet_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGold = makeMat('mat_gold_filigree', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlume = makeMat('mat_plume_feather', 'secondary_trim', {
        color: pal.plume, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matPlumeTip = makeMat('mat_plume_tip', 'cloth_accent', {
        color: pal.plumeTip, roughness: 0.66, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_cabochon_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.10, metalness: 0.14,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matPearl = makeMat('mat_pearl_accent', 'glass_clear', {
        color: pal.pearl, roughness: 0.14, metalness: 0.12
    });

    const decalCrestMat = makeCanvasDecal('decal_venetian_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rad * 0.62, cy + Math.sin(a) * rad * 0.62, w * 0.032, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.14)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VENEZIA', cx, cy, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_gilded;
        if (matByName.mat_mask_porcelain) matByName.mat_mask_porcelain.color.set(p.shell);
        if (matByName.mat_velvet_liner) matByName.mat_velvet_liner.color.set(p.liner);
        if (matByName.mat_gold_filigree) matByName.mat_gold_filigree.color.set(p.gold);
        if (matByName.mat_plume_feather) matByName.mat_plume_feather.color.set(p.plume);
        if (matByName.mat_plume_tip) matByName.mat_plume_tip.color.set(p.plumeTip);
        if (matByName.mat_pearl_accent) matByName.mat_pearl_accent.color.set(p.pearl);
        if (matByName.mat_cabochon_gem) {
            matByName.mat_cabochon_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_cabochon_gem, p.gem, 0.18);
            setNightEmissive(matByName.mat_cabochon_gem, p.gem, 1.35);
        }
    });

    // 1. Primary Sculpted Mask Faceplate (Upper Brow Arch, Lower Cheek Wings, Nose Bridge)
    const browPts = [];
    const browStations = [];
    const browSteps = 12;
    for (let i = 0; i <= browSteps; i++) {
        const t = i / browSteps;
        const u = t * 2 - 1;
        const absU = Math.abs(u);
        const x = u * L.wingHalfW;
        const archLift = Math.sin(absU * Math.PI) * 0.018 * S + Math.pow(absU, 1.8) * 0.022 * S * wingFlare;
        const y = L.browY - 0.008 * S * Math.exp(-absU * absU * 10) + archLift;
        const z = evalFaceZ(x) + 0.004 * S * (1 - absU * 0.6);
        browPts.push([x, y, z]);
        const hHalf = (0.024 - 0.008 * Math.pow(absU, 1.4)) * S;
        const dHalf = (0.0085 - 0.002 * absU) * S;
        browStations.push({ t, profile: 'd_trim', scaleX: dHalf, scaleY: hHalf });
    }
    const browMesh = markNamedPart(makeMesh('mask_brow_arch', makeLoftSurface(browPts, browStations, {
        tubularSeg: 28, radialSeg: 12, normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true
    }), matShell));
    animGroup.add(browMesh);

    const linerBrowPts = browPts.map(([x, y, z], idx) => {
        const u = (idx / browSteps) * 2 - 1;
        return [x * 0.94, y - 0.002 * S, z - 0.0085 * S * (1 - Math.abs(u) * 0.2)];
    });
    const linerBrowStations = browStations.map((st) => ({
        t: st.t, profile: 'd_trim', scaleX: st.scaleX * 0.62, scaleY: st.scaleY * 0.78
    }));
    animGroup.add(makeMesh('mask_liner_brow', makeLoftSurface(linerBrowPts, linerBrowStations, {
        tubularSeg: 22, radialSeg: 10, normalHint: [0, 0, -1], binormalHint: [0, 1, 0], smoothCapNormals: true
    }), matLiner));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPts = [];
        const cheekStations = [];
        const cSteps = 9;
        for (let i = 0; i <= cSteps; i++) {
            const t = i / cSteps;
            const x = sgn * (0.010 * S + t * (L.wingHalfW * 0.98 - 0.010 * S));
            const dip = Math.sin(t * Math.PI) * 0.016 * S;
            const flareUp = Math.pow(t, 2.2) * 0.056 * S * wingFlare;
            const y = -0.022 * S - dip + flareUp;
            const z = evalFaceZ(x) + 0.003 * S * (1 - t * 0.5);
            cheekPts.push([x, y, z]);
            const hHalf = (0.024 * Math.sin(0.22 + t * 2.3) + 0.009) * S;
            const dHalf = (0.0085 - 0.0022 * t) * S;
            cheekStations.push({ t, profile: 'd_trim', scaleX: dHalf, scaleY: hHalf });
        }
        animGroup.add(markNamedPart(makeMesh(`mask_cheek_${side}`, makeLoftSurface(cheekPts, cheekStations, {
            tubularSeg: 20, radialSeg: 12, normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true
        }), matShell)));

        const linerCheekPts = cheekPts.map(([x, y, z]) => [x * 0.95, y + 0.001 * S, z - 0.0085 * S]);
        const linerCheekStations = cheekStations.map((st) => ({
            t: st.t, profile: 'd_trim', scaleX: st.scaleX * 0.60, scaleY: st.scaleY * 0.76
        }));
        animGroup.add(makeMesh(`mask_liner_cheek_${side}`, makeLoftSurface(linerCheekPts, linerCheekStations, {
            tubularSeg: 16, radialSeg: 10, normalHint: [0, 0, -1], binormalHint: [0, 1, 0], smoothCapNormals: true
        }), matLiner));
    }

    const nosePts = [
        [0, L.browY + 0.008 * S, L.bridgeZ + 0.006 * S],
        [0, 0.016 * S, L.bridgeZ + 0.012 * S],
        [0, -0.012 * S, L.bridgeZ + 0.020 * S],
        [0, -0.038 * S, L.bridgeZ + 0.024 * S],
        [0, -0.048 * S, L.bridgeZ + 0.012 * S]
    ];
    const noseStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.010 * S, scaleY: 0.017 * S },
        { t: 0.30, profile: 'd_trim', scaleX: 0.012 * S, scaleY: 0.014 * S },
        { t: 0.62, profile: 'd_trim', scaleX: 0.013 * S, scaleY: 0.016 * S },
        { t: 0.86, profile: 'd_trim', scaleX: 0.011 * S, scaleY: 0.018 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.007 * S, scaleY: 0.012 * S }
    ];
    animGroup.add(markNamedPart(makeMesh('mask_nose_bridge', makeLoftSurface(nosePts, noseStations, {
        tubularSeg: 16, radialSeg: 12, normalHint: [0, 0, 1], binormalHint: [1, 0, 0], smoothCapNormals: true
    }), matShell)));

    // 2. Raised Gilded Almond Eye Bezels & Baroque Perimeter Filigree
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyePts = [];
        const eSteps = 20;
        for (let i = 0; i < eSteps; i++) {
            const ang = (i / eSteps) * Math.PI * 2;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const catTilt = c * sgn * 0.0055 * S;
            const x = sgn * L.eyeCenterX + c * L.eyeRx;
            const y = L.eyeCenterY + s * L.eyeRy * (1 - 0.18 * Math.abs(c)) + catTilt;
            const z = evalFaceZ(x) + 0.0085 * S;
            eyePts.push([x, y, z]);
        }
        animGroup.add(markNamedPart(makeMesh(`eye_rim_${side}`, makeTaperedTube(eyePts, L.rRim, 24, 8, { closed: true }), matGold)));
    }

    const topRimPts = browPts.map(([x, y, z], idx) => {
        const u = (idx / browSteps) * 2 - 1;
        return [x, y + (0.022 - 0.007 * Math.abs(u)) * S, z + 0.004 * S];
    });
    animGroup.add(makeMesh('filigree_rim_top', makeTaperedTube(topRimPts, [L.rRim * 0.75, L.rRim * 1.15, L.rRim * 0.75], 28, 8), matGold));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const botRimPts = [];
        for (let i = 0; i <= 8; i++) {
            const t = i / 8;
            const x = sgn * (0.012 * S + t * (L.wingHalfW * 0.96 - 0.012 * S));
            const y = -0.044 * S - Math.sin(t * Math.PI) * 0.014 * S + Math.pow(t, 2.0) * 0.056 * S * wingFlare;
            const z = evalFaceZ(x) + 0.0055 * S;
            botRimPts.push([x, y, z]);
        }
        animGroup.add(makeMesh(`filigree_rim_bot_${side}`, makeTaperedTube(botRimPts, [L.rRim * 0.9, L.rRim * 1.05, L.rRim * 0.7], 18, 8), matGold));

        // Cheek decorative filigree scroll & pearl studs
        const scrollPts = [
            [sgn * (L.eyeCenterX + 0.012 * S), -0.026 * S, evalFaceZ(L.eyeCenterX + 0.012 * S) + 0.009 * S],
            [sgn * (L.eyeCenterX + 0.032 * S), -0.032 * S, evalFaceZ(L.eyeCenterX + 0.032 * S) + 0.009 * S],
            [sgn * (L.eyeCenterX + 0.044 * S), -0.016 * S, evalFaceZ(L.eyeCenterX + 0.044 * S) + 0.009 * S],
            [sgn * (L.eyeCenterX + 0.034 * S), -0.006 * S, evalFaceZ(L.eyeCenterX + 0.034 * S) + 0.009 * S]
        ];
        animGroup.add(makeMesh(`cheek_scroll_${side}`, makeTaperedTube(scrollPts, [0.0036 * S, 0.0028 * S, 0.0022 * S], 14, 6), matGold));

        const pearlCheek = makeMesh(`cheek_pearl_${side}`, makeLatheProfile([
            [0, -L.rPearl * 0.7], [L.rPearl, 0], [0, L.rPearl]
        ], 12), matPearl);
        const px = sgn * (L.eyeCenterX + 0.030 * S);
        pearlCheek.position.set(px, -0.020 * S, evalFaceZ(px) + 0.0085 * S);
        pearlCheek.rotation.x = Math.PI * 0.5;
        animGroup.add(pearlCheek);

        const browStud = makeMesh(`brow_stud_${side}`, makeLatheProfile([
            [0, -L.rPearl * 0.6], [L.rPearl * 0.85, 0], [0, L.rPearl * 0.85]
        ], 10), matGold);
        const bx = sgn * (L.eyeCenterX * 0.88);
        browStud.position.set(bx, L.browY + 0.012 * S, evalFaceZ(bx) + 0.010 * S);
        browStud.rotation.x = Math.PI * 0.5;
        animGroup.add(browStud);
    }

    // 3. Central Forehead Baroque Crest, Core Cabochon Gem & Venetian Medallion Decal
    const crestPlaque = markNamedPart(makeMesh('crest_plaque', makeRoundedBox(0.046 * S, 0.048 * S, 0.016 * S, 0.008 * S, 2, 2.5), matGold));
    crestPlaque.position.set(0, L.browY + 0.022 * S, L.bridgeZ + 0.006 * S);
    animGroup.add(crestPlaque);

    mountSurfaceDecal('decal_forehead_crest', crestPlaque, decalCrestMat, [0.036 * S, 0.036 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const volutePts = [
            [sgn * 0.014 * S, L.browY + 0.026 * S, L.bridgeZ + 0.011 * S],
            [sgn * 0.034 * S, L.browY + 0.048 * S, L.bridgeZ + 0.007 * S],
            [sgn * 0.048 * S, L.browY + 0.034 * S, L.bridgeZ + 0.002 * S],
            [sgn * 0.036 * S, L.browY + 0.022 * S, L.bridgeZ + 0.006 * S]
        ];
        animGroup.add(makeMesh(`crest_scroll_${side}`, makeTaperedTube(volutePts, [0.0045 * S, 0.0036 * S, 0.0025 * S], 14, 7), matGold));
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.browY + 0.024 * S, L.bridgeZ + 0.016 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const gemBezel = makeMesh('crest_gem_bezel', makeLatheProfile([
        [0, -0.004 * S], [L.rGem * 1.25, -0.003 * S], [L.rGem * 1.15, 0.005 * S], [L.rGem * 0.78, 0.006 * S], [0, 0.002 * S]
    ], 14), matGold);
    gemBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(gemBezel);

    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
    gemGeo.scale(0.88, 1.18, 0.62);
    const gemMesh = markNamedPart(makeMesh('crest_cabochon_gem', gemGeo, matGem, false));
    gemMesh.position.set(0, 0, 0.005 * S);
    corePivot.add(gemMesh);

    // 4. Asymmetric Left-Temple Venetian Feather Plume & Filigree Brooch (Structure Knob)
    if (hasPlume) {
        const broochX = L.wingHalfW * 0.86;
        const broochY = L.browY + 0.024 * S * wingFlare;
        const broochZ = evalFaceZ(broochX) + 0.009 * S;

        const plumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [broochX, broochY, broochZ], {
            role: 'plume_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 22], z: [-22, 18] }
        }));

        const broochBase = markNamedPart(makeMesh('plume_brooch_base', makeLatheProfile([
            [0, -0.006 * S], [L.rBrooch, -0.002 * S], [L.rBrooch * 0.88, 0.006 * S], [0, 0.008 * S]
        ], 14), matGold));
        broochBase.rotation.set(Math.PI * 0.5, 0, -0.22);
        plumePivot.add(broochBase);

        const broochGem = makeMesh('plume_brooch_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem * 0.72, 0)), matGem, false);
        broochGem.position.set(0.002 * S, 0.002 * S, 0.009 * S);
        plumePivot.add(broochGem);

        const pearlDrop = makeMesh('plume_pearl_drop', makeLatheProfile([
            [0, -0.026 * S], [0.0075 * S, -0.016 * S], [0.0045 * S, -0.004 * S], [0, 0]
        ], 10), matPearl);
        pearlDrop.position.set(0.004 * S, -L.rBrooch * 0.85, 0.002 * S);
        plumePivot.add(pearlDrop);

        makeSkinnedTube('plume_spine_skinned', [
            [0, 0, 0],
            [0.024 * S, 0.068 * S, -0.012 * S],
            [0.062 * S, 0.132 * S, -0.032 * S],
            [0.106 * S, 0.175 * S, -0.052 * S]
        ], [0.0055 * S, 0.0042 * S, 0.0028 * S, 0.0014 * S], matGold, {
            boneCount: 3, bonePrefix: 'plume', parent: plumePivot, pinRoot: true, tubularSeg: 14, radialSeg: 6
        });

        const featherConfigs = [
            { name: 'plume_feather_1', len: 0.165 * S, w: 0.044 * S, rot: [-1.18, 0.36, -0.26], mat: matPlume },
            { name: 'plume_feather_2', len: 0.145 * S, w: 0.038 * S, rot: [-1.02, 0.62, -0.44], mat: matPlumeTip },
            { name: 'plume_feather_3', len: 0.125 * S, w: 0.034 * S, rot: [-1.32, 0.12, -0.10], mat: matPlume }
        ];
        for (const fc of featherConfigs) {
            const fGeo = makeFeatherGeo(fc.len, fc.w, 0.005 * S, {
                style: 'plume_phoenix', side: 'l', droop: 0.026 * S, curveX: 0.018 * S, segL: 6, ringPts: 6
            });
            const fMesh = markNamedPart(makeMesh(fc.name, fGeo, fc.mat));
            fMesh.position.set(0.004 * S, 0.006 * S, -0.002 * S);
            fMesh.rotation.set(fc.rot[0], fc.rot[1], fc.rot[2]);
            plumePivot.add(fMesh);
        }
    }

    // 5. Articulated Foldable Gilded Temple Arms & Velvet Ear Sleeves (Zeroed Rest Pose)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bracket = makeMesh(`temple_bracket_${side}`, makeRoundedBox(0.022 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.4), matGold);
        bracket.position.set(sgn * (L.templeHalfW - 0.008 * S), L.hingeY, L.hingeZ + 0.006 * S);
        animGroup.add(bracket);

        const templePivot = markNamedPart(mountPivotAtLocal(`temple_${side}_pivot`, animGroup, [sgn * L.templeHalfW, L.hingeY, L.hingeZ], {
            role: 'temple_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: side === 'l' ? { y: [0, 90] } : { y: [-90, 0] },
            defaultOpenRatio: foldAmount
        }));

        const hingeKnuckle = makeMesh(`temple_hinge_${side}`, makeRoundedBox(0.014 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.4), matGold);
        templePivot.add(hingeKnuckle);

        const foldOffset = makeOffsetGroup(templePivot, `temple_fold_offset_${side}`, { rot: [0, sgn * L.foldRad, 0] });

        const armPts = [
            [0, 0, 0.004 * S],
            [sgn * 0.004 * S, 0.002 * S, -L.templeLen * 0.35],
            [sgn * 0.002 * S, 0.000 * S, -L.templeLen * 0.72],
            [-sgn * 0.008 * S, -0.018 * S, -L.templeLen * 0.94],
            [-sgn * 0.012 * S, -0.040 * S, -L.templeLen]
        ];
        foldOffset.add(markNamedPart(makeMesh(`temple_arm_${side}`, makeTaperedTube(armPts, [0.0048 * S, 0.0042 * S, 0.0038 * S, 0.0035 * S], 18, 8, {
            profile: 'd_trim', normalHint: [sgn, 0, 0]
        }), matGold)));

        const sleevePts = armPts.slice(2);
        foldOffset.add(makeMesh(`temple_sleeve_${side}`, makeTaperedTube(sleevePts, [0.0056 * S, 0.0062 * S, 0.0050 * S], 12, 8), matLiner));

        const ribbonPts = [
            [-sgn * 0.011 * S, -0.036 * S, -L.templeLen + 0.002 * S],
            [-sgn * 0.018 * S, -0.068 * S, -L.templeLen - 0.016 * S],
            [-sgn * 0.010 * S, -0.102 * S, -L.templeLen - 0.028 * S]
        ];
        foldOffset.add(makeMesh(`temple_ribbon_${side}`, makeTaperedTube(ribbonPts, [0.0042 * S, 0.0068 * S, 0.0032 * S], 10, 6, {
            profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1]
        }), matPlumeTip));

        addCollider({
            name: `col_temple_${side}`, type: 'box', parentNode: templePivot,
            center: [0, -0.012 * S, -L.templeLen * 0.5],
            halfExtents: [0.014 * S, 0.026 * S, L.templeLen * 0.52], layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear', hairOcclusion: 'none' });
    addCollider({
        name: 'col_mask_face', type: 'box', parentNode: animGroup,
        center: [0, 0.012 * S, L.bridgeZ - 0.018 * S],
        halfExtents: [L.wingHalfW * 0.98, 0.068 * S, 0.048 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}