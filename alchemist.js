// Asset: alchemist | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Vinyl-chibi fantasy Alchemist with brass compound goggles, open-front apothecary coat,
// reagent bandolier, skinned coattail, dorsal distillation pack, and glowing night elixirs.

export const meta = {
    id: 'alchemist',
    name: 'Alchemist',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'alchemist', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_elixir', options: ['emerald_elixir', 'crimson_transmuter', 'aether_scholar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'goggles_hat', options: ['goggles_hat', 'hood_goggles', 'goggles_only'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Alchemist', values: { colorway: 'emerald_elixir', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'goggles_hat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Brewer', values: { colorway: 'emerald_elixir', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'goggles_only', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Transmuter', values: { colorway: 'crimson_transmuter', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'goggles_hat', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Aether Nocturne', values: { colorway: 'aether_scholar', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'hood_goggles', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Apothecary', values: { colorway: 'crimson_transmuter', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'goggles_only', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alchemist_potion_flask', 'apothecary_brewing_table', 'alchemical_mortar_pestle', 'herb_storage_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_elixir', 'crimson_transmuter', 'aether_scholar'], 'emerald_elixir');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['goggles_hat', 'hood_goggles', 'goggles_only'], 'goggles_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        emerald_elixir: { coat: '#2B6E5B', vest: '#E8DEC8', leather: '#5A3A22', wood: '#9C6B3F', brass: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', elixir: '#34E87A', glass: '#A8E4F8' },
        crimson_transmuter: { coat: '#8F2E3E', vest: '#E3D5BF', leather: '#4B2D1E', wood: '#8A5A36', brass: '#E0AE52', skin: '#F2C1A0', hair: '#2D2630', elixir: '#FF4D6A', glass: '#B6E6FA' },
        aether_scholar: { coat: '#2E3A5E', vest: '#D2DCE8', leather: '#2A2F3D', wood: '#6E4F37', brass: '#B2C2D4', skin: '#ECC0A6', hair: '#262B38', elixir: '#00E5FF', glass: '#9CE8FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.emerald_elixir;
    const elixirHex = resolveHex(accentColor, pal.elixir);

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
        packW: 0.24 * S * buildWidth,
        packH: 0.25 * S,
        packD: 0.105 * S
    });

    const matSkin = makeMat('mat_alch_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_alch_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.46, metalness: 0.0 });
    const matCoat = makeMat('mat_alch_coat', 'cloth_accent', { color: pal.coat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_alch_vest', 'primary_surface', { color: pal.vest, roughness: 0.78, metalness: 0.02, microKind: 'cloth' });
    const matLeather = makeMat('mat_alch_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_alch_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_alch_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_alch_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_alch_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matElixir = makeMat('mat_alch_elixir', 'emissive_core', {
        color: elixirHex, roughness: 0.14, metalness: 0.08,
        emissive: elixirHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: elixirHex, dayEmissiveIntensity: 0.30,
        nightEmissive: elixirHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_alch_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#F6EDD9';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        ctx.strokeStyle = '#B87C2A';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        for (let i = 0; i < 3; i++) {
            const a = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
            const px = cx + Math.cos(a) * r * 0.68;
            const py = cy + Math.sin(a) * r * 0.68;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#3B2820';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ALCH', cx, cy + r * 0.02, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_elixir;
        const eHex = rHex(applied.accentColor, p.elixir);
        if (matByName.mat_alch_coat) matByName.mat_alch_coat.color.set(p.coat);
        if (matByName.mat_alch_vest) matByName.mat_alch_vest.color.set(p.vest);
        if (matByName.mat_alch_leather) matByName.mat_alch_leather.color.set(p.leather);
        if (matByName.mat_alch_wood) matByName.mat_alch_wood.color.set(p.wood);
        if (matByName.mat_alch_brass) matByName.mat_alch_brass.color.set(p.brass);
        if (matByName.mat_alch_hair) matByName.mat_alch_hair.color.set(p.hair);
        if (matByName.mat_alch_glass) matByName.mat_alch_glass.color.set(p.glass);
        if (matByName.mat_alch_elixir) {
            matByName.mat_alch_elixir.color.set(eHex);
            setDayEmissive(matByName.mat_alch_elixir, eHex, 0.30);
            setNightEmissive(matByName.mat_alch_elixir, eHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('alch_waistcoat', torsoSpec.makeTorsoGeo(), matVest));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 46, lapelFlare: 0.018 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('alch_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('alch_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.058 * S, 0.052 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const buckle = makeMesh('alch_belt_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGemPos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.013 * S);
    const buckleGemGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.012 * S, 0.005 * S, 2, 2.4);
    const buckleGem = makeMesh('alch_buckle_gem', buckleGemGeo, matElixir, false);
    buckleGem.position.set(buckleGemPos[0], buckleGemPos[1], buckleGemPos[2]);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const makeMiniVial = (vialName, rVial, hVial, parent, pos, rot) => {
        const g = new THREE.Group();
        g.name = `${vialName}_grp`;
        g.position.set(pos[0], pos[1], pos[2]);
        g.rotation.set(rot[0], rot[1], rot[2]);
        const liqGeo = makeLatheProfile([
            [0, 0.004 * S], [rVial * 0.72, 0.005 * S], [rVial * 0.80, hVial * 0.34],
            [rVial * 0.68, hVial * 0.56], [0, hVial * 0.58]
        ], 10);
        g.add(makeMesh(`${vialName}_liq`, liqGeo, matElixir, false));
        liqGeo.dispose();
        const glassGeo = makeLatheProfile([
            [0, 0], [rVial * 0.88, 0.003 * S], [rVial, hVial * 0.35],
            [rVial * 0.82, hVial * 0.62], [rVial * 0.44, hVial * 0.78],
            [rVial * 0.54, hVial * 0.90], [0, hVial * 0.90]
        ], 12);
        g.add(makeMesh(`${vialName}_glass`, glassGeo, matGlass, false));
        glassGeo.dispose();
        const corkGeo = makeLatheProfile([
            [0, hVial * 0.84], [rVial * 0.38, hVial * 0.84],
            [rVial * 0.46, hVial * 1.12], [0, hVial * 1.14]
        ], 10);
        g.add(makeMesh(`${vialName}_cork`, corkGeo, matWood, false));
        corkGeo.dispose();
        parent.add(g);
    };

    const leftPouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.46, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.075 * S, 0.016 * S, 2, 2.3);
    const leftPouch = markNamedPart(makeMesh('alch_herb_pouch', pouchGeo, matLeather));
    leftPouch.position.set(leftPouchPos[0], leftPouchPos[1] - 0.025 * S, leftPouchPos[2]);
    leftPouch.rotation.set(0, 0.12, -0.08);
    trunk.torsoPivot.add(leftPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('alch_pouch_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(leftPouchPos[0] + 0.032 * S, leftPouchPos[1] - 0.012 * S, leftPouchPos[2] + 0.010 * S);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    for (const [idx, ang] of [-0.52, -0.82].entries()) {
        const vp = torsoSpec.evalOuterSurfaceAt(0.09 * S, ang, 0.014 * S);
        makeMiniVial(`belt_vial_${idx + 1}`, 0.019 * S, 0.068 * S, trunk.torsoPivot, [vp[0], vp[1] - 0.032 * S, vp[2]], [0.06, -ang, 0.10]);
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.56, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.010 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('alch_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (const [idx, u] of [0.28, 0.52, 0.74].entries()) {
        const yV = L.torsoH * (0.82 - u * 0.58);
        const angV = 0.44 - u * 0.92;
        const pV = torsoSpec.evalOuterSurfaceAt(yV, angV, 0.020 * S);
        makeMiniVial(`chest_vial_${idx + 1}`, 0.013 * S, 0.056 * S, trunk.torsoPivot, [pV[0], pV[1] - 0.024 * S, pV[2]], [0.12, angV * 0.5, -0.52]);
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.062 * S, 0], [0.088 * S, 0.008 * S], [0.098 * S, 0.044 * S],
        [0.084 * S, 0.052 * S], [0.066 * S, 0.018 * S], [0.062 * S, 0]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('alch_collar', collarGeo, matCoat));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const packBackZ = -(L.torsoD * 0.5 + L.packD * 0.5 + 0.012 * S);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.58);
    const packBodyGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.018 * S, 2, 2.3);
    const packBody = markNamedPart(makeMesh('alch_distiller_pack', packBodyGeo, matWood));
    packBody.position.set(0, packY, packBackZ);
    trunk.upperTorsoHost.add(packBody);
    packBodyGeo.dispose();

    for (const sgn of [-1, 1]) {
        const strapGeo = makeRoundedBox(0.022 * S, L.packH + 0.010 * S, L.packD + 0.012 * S, 0.005 * S, 2, 2.4);
        const strap = makeMesh(`pack_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matLeather, false);
        strap.position.set(sgn * L.packW * 0.34, packY, packBackZ);
        trunk.upperTorsoHost.add(strap);
        strapGeo.dispose();

        const rFlask = 0.036 * S;
        const hFlask = 0.14 * S;
        const fx = sgn * (L.packW * 0.28);
        const fz = packBackZ - L.packD * 0.5 - rFlask * 0.72;
        const fy = packY - L.packH * 0.28;
        makeMiniVial(`back_flask_${sgn > 0 ? 'l' : 'r'}`, rFlask, hFlask, trunk.upperTorsoHost, [fx, fy, fz], [0, 0, 0]);

        const cradleGeo = new THREE.TorusGeometry(rFlask * 1.04, 0.007 * S, 8, 16);
        const cradle = makeMesh(`pack_cradle_${sgn > 0 ? 'l' : 'r'}`, cradleGeo, matBrass, false);
        cradle.rotation.x = Math.PI * 0.5;
        cradle.position.set(fx, fy + hFlask * 0.38, fz);
        trunk.upperTorsoHost.add(cradle);
        cradleGeo.dispose();
    }

    const pipeZ = packBackZ - L.packD * 0.5 - 0.026 * S;
    const pipeY = packY + L.packH * 0.34;
    const pipePts = [
        [L.packW * 0.28, pipeY - 0.01 * S, pipeZ],
        [L.packW * 0.24, pipeY + 0.055 * S, pipeZ - 0.015 * S],
        [0, pipeY + 0.075 * S, pipeZ - 0.025 * S],
        [-L.packW * 0.24, pipeY + 0.055 * S, pipeZ - 0.015 * S],
        [-L.packW * 0.28, pipeY - 0.01 * S, pipeZ]
    ];
    const pipeGeo = makeTaperedTube(pipePts, 0.009 * S, 16, 8);
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('alch_condenser_pipe', pipeGeo, matBrass)));
    pipeGeo.dispose();

    const dialBezelGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.014 * S], [0.038 * S, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const dialBezel = makeMesh('alch_pack_gauge', dialBezelGeo, matBrass, false);
    dialBezel.rotation.x = -Math.PI * 0.5;
    dialBezel.position.set(0, packY + 0.015 * S, packBackZ - L.packD * 0.5 - 0.006 * S);
    trunk.upperTorsoHost.add(dialBezel);
    dialBezelGeo.dispose();
    mountSurfaceDecal('alch_gauge_face', dialBezel, matDialDecal, [0.068 * S, 0.068 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004, parent: dialBezel
    });

    const robePivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(L.torsoD * 0.5 + 0.020 * S)], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 36], y: [-18, 18], z: [-18, 18] }
    });
    const hemGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.34 * S, 0.014 * S, {
        segX: 8, segY: 8, centered: false, topWidthRatio: 0.84, bottomWidthRatio: 1.24,
        wrapCurvX: 1.15, curveZ: -0.055 * S, pleatAmp: 0.008 * S, pleatCount: 3
    });
    const robeRig = bindAutoSkinByAxis('alch_robe_hem', hemGeo, matCoat, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robePivot, ignoreGroundAlign: true
    });
    robeRig.bones.forEach((b, idx) => {
        if (idx > 0) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-12, 34], y: [-16, 16], z: [-16, 16] } });
        }
    });
    hemGeo.dispose();

    const headMesh = markNamedPart(makeMesh('alch_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: elixirHex, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        blushGeo.scale(1.35, 0.72, 0.45);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'goggles_only',
        underHelmet: headgearStyle !== 'goggles_only'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const headCenterY = L.headH * 0.46;
    const strapPts = [];
    for (let i = 0; i <= 16; i++) {
        const az = -180 + (i * 360) / 16;
        const el = 23 + Math.cos((az * Math.PI) / 180) * 4;
        const pt = evalVinylHeadPoint(L.headH, az, el, 0.016 * S);
        strapPts.push([pt[0], pt[1] + headCenterY, pt[2]]);
    }
    const goggleStrapGeo = makeTaperedTube(strapPts, 0.011 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.45 });
    trunk.headPivot.add(makeMesh('alch_goggle_strap', goggleStrapGeo, matLeather, false));
    goggleStrapGeo.dispose();

    const goggleLPos = evalVinylHeadPoint(L.headH, 19, 25, 0.024 * S);
    const goggleRPos = evalVinylHeadPoint(L.headH, -19, 25, 0.024 * S);
    const rLensL = 0.044 * S;
    const rLensR = 0.038 * S;
    for (const [side, gp, rLens] of [['l', goggleLPos, rLensL], ['r', goggleRPos, rLensR]]) {
        const sgn = side === 'l' ? 1 : -1;
        const housingGeo = makeLatheProfile([
            [0, 0], [rLens, 0], [rLens * 1.08, 0.022 * S], [rLens * 0.96, 0.036 * S], [0, 0.036 * S]
        ], 16);
        const housing = markNamedPart(makeMesh(`goggle_housing_${side}`, housingGeo, matBrass));
        housing.position.set(gp[0], gp[1] + headCenterY, gp[2]);
        housing.rotation.set(Math.PI * 0.42, sgn * 0.24, 0);
        trunk.headPivot.add(housing);
        housingGeo.dispose();

        const lensGeo = new THREE.CylinderGeometry(rLens * 0.80, rLens * 0.80, 0.010 * S, 14);
        const lens = makeMesh(`goggle_lens_${side}`, lensGeo, matElixir, false);
        lens.position.set(0, 0.033 * S, 0);
        housing.add(lens);
        lensGeo.dispose();

        if (side === 'r') {
            const loupeGeo = makeLatheProfile([
                [0, 0], [rLens * 0.56, 0], [rLens * 0.62, 0.020 * S], [0, 0.020 * S]
            ], 12);
            const loupe = makeMesh('goggle_loupe_r', loupeGeo, matBrass, false);
            loupe.position.set(-rLens * 0.42, 0.032 * S, -rLens * 0.25);
            housing.add(loupe);
            loupeGeo.dispose();
        }
    }
    const bridgePos = evalVinylHeadPoint(L.headH, 0, 26, 0.028 * S);
    const bridgeGeo = makeRoundedBox(0.056 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    const bridge = makeMesh('goggle_bridge', bridgeGeo, matBrass, false);
    bridge.position.set(bridgePos[0], bridgePos[1] + headCenterY, bridgePos[2]);
    trunk.headPivot.add(bridge);
    bridgeGeo.dispose();

    if (headgearStyle === 'goggles_hat') {
        const hatGroup = new THREE.Group();
        hatGroup.name = 'alch_hat_grp';
        hatGroup.position.set(0, headCenterY + L.headH * 0.34, -0.010 * S);
        hatGroup.rotation.set(-0.08, 0, -0.09);
        trunk.headPivot.add(hatGroup);

        const brimGeo = makeLatheProfile([
            [0, -0.012 * S], [0.22 * S, -0.018 * S], [0.34 * S, -0.008 * S],
            [0.36 * S, 0.012 * S], [0.22 * S, 0.026 * S], [0.16 * S, 0.042 * S], [0, 0.042 * S]
        ], 24);
        hatGroup.add(markNamedPart(makeMesh('alch_hat_brim', brimGeo, matCoat)));
        brimGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.022 * S], [0.172 * S, 0.022 * S], [0.165 * S, 0.068 * S], [0, 0.068 * S]
        ], 20);
        hatGroup.add(makeMesh('alch_hat_band', bandGeo, matLeather));
        bandGeo.dispose();

        const hatBuckleGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const hatBuckle = makeMesh('alch_hat_buckle', hatBuckleGeo, matBrass, false);
        hatBuckle.position.set(0.065 * S, 0.045 * S, 0.160 * S);
        hatBuckle.rotation.y = 0.38;
        hatGroup.add(hatBuckle);
        hatBuckleGeo.dispose();

        const conePts = [
            [0, 0.045 * S, 0],
            [0.012 * S, 0.16 * S, -0.018 * S],
            [0.045 * S, 0.27 * S, -0.065 * S],
            [0.095 * S, 0.33 * S, -0.135 * S],
            [0.145 * S, 0.30 * S, -0.205 * S]
        ];
        const coneGeo = makeTaperedTube(conePts, [0.158 * S, 0.118 * S, 0.072 * S, 0.034 * S, 0.010 * S], 18, 16);
        hatGroup.add(markNamedPart(makeMesh('alch_hat_crown', coneGeo, matCoat)));
        coneGeo.dispose();

        makeMiniVial('hat_vial', 0.014 * S, 0.052 * S, hatGroup, [-0.155 * S, 0.035 * S, 0.065 * S], [0.15, -0.45, 0.32]);
    } else if (headgearStyle === 'hood_goggles') {
        const hoodGeo = makeHoodShell(L.headH, { style: 'mage_deep', faceOpenHalfWDeg: 56 });
        const hoodMesh = markNamedPart(makeMesh('alch_hood', hoodGeo, matCoat));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_${side}`, cuffGeo, matLeather)));
        cuffGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.052 * S, 0.007 * S, 8, 16);
        const ring = makeMesh(`cuff_ring_${side}`, ringGeo, matBrass, false);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, -L.lowerArmLen * 0.24, 0);
        arm.lowerAttachFrame.add(ring);
        ringGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.82, 0.042 * S, 0.014 * S, 2.6 / Math.max(0.05, pW), 1.0, { oval: 0.5 }), 0.14);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matBrass, false);
            trimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            trimMesh.position.set(sgn * (pW * 0.36), 0.034 * S, 0);
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                makeMiniVial(`pauldron_vial_${side}`, 0.014 * S, 0.052 * S, pPivot, [sgn * (pW * 0.50), 0.020 * S, 0.042 * S], [0.22, 0, -sgn * 0.35]);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-28, 28], y: [-20, 20], z: [-18, 18] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.5 + L.packD + 0.02 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.56, 0.06 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.07 * S), 0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_alch_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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