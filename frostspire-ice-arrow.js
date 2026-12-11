// Asset: frostspire_ice_arrow | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: projectile_ammo | Rig: projectile_flight | 4-Stage Precision Ice Ordinance

export const meta = {
    id: 'frostspire_ice_arrow',
    name: 'Frostspire Ice Arrow',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core', 'frost_element'],
    sceneTags: ['projectile', 'arrow', 'ice', 'frost', 'crystal', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier', options: ['glacier', 'aurora', 'permafrost'] },
        warheadStyle: { type: 'select', group: 'structure', default: 'broadhead', options: ['broadhead', 'armor_piercing', 'arcane_crystal'] },
        shaftLength: { type: 'number', group: 'proportion', default: 0.88, min: 0.70, max: 1.06, step: 0.06 },
        finCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasEnergyRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacier Broadhead',
            values: { colorway: 'glacier', warheadStyle: 'broadhead', shaftLength: 0.88, finCount: 3, hasEnergyRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Permafrost Bodkin',
            values: { colorway: 'permafrost', warheadStyle: 'armor_piercing', shaftLength: 0.70, finCount: 3, hasEnergyRing: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Aurora Lance',
            values: { colorway: 'aurora', warheadStyle: 'arcane_crystal', shaftLength: 1.06, finCount: 4, hasEnergyRing: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Luminous Frost Prism',
            values: { colorway: 'glacier', warheadStyle: 'arcane_crystal', shaftLength: 0.94, finCount: 3, hasEnergyRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Quad-Fletch War Arrow',
            values: { colorway: 'permafrost', warheadStyle: 'broadhead', shaftLength: 0.82, finCount: 4, hasEnergyRing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['frostbite_recurve_bow', 'arctic_quiver_pack', 'glacier_shatter_rune', 'winter_ranger_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, rand,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier', 'aurora', 'permafrost'], 'glacier');
    const warheadStyle = pick(options.warheadStyle, ['broadhead', 'armor_piercing', 'arcane_crystal'], 'broadhead');
    const shaftLength = clamp(options.shaftLength, 0.70, 1.06, 0.88);
    const finCount = clampInt(options.finCount, 3, 4, 3);
    const hasEnergyRing = options.hasEnergyRing !== undefined ? Boolean(options.hasEnergyRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, warheadStyle, shaftLength, finCount, hasEnergyRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        glacier: { ice: '#8FE3FF', core: '#00E5FF', metal: '#C6D4E3', shaft: '#7E8E9E', wrap: '#2D4159', vane: '#EEF7FF' },
        aurora: { ice: '#A6F2E8', core: '#38F2B5', metal: '#D4DCE8', shaft: '#6E7A94', wrap: '#382B54', vane: '#F0FBF9' },
        permafrost: { ice: '#9DC4F5', core: '#4DA6FF', metal: '#AAB7C6', shaft: '#5D6A78', wrap: '#27313E', vane: '#DCE8F5' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier;

    const headLenVal = warheadStyle === 'armor_piercing' ? 0.24 : (warheadStyle === 'arcane_crystal' ? 0.22 : 0.21);
    const L = strictLayout({
        S,
        len: shaftLength * S,
        halfL: shaftLength * 0.5 * S,
        rShaft: 0.015 * S,
        rCollar: 0.027 * S,
        headLen: headLenVal * S,
        collarLen: 0.088 * S,
        vaneLen: 0.195 * S,
        rRing: 0.050 * S
    });

    const matIceOuter = makeMat('mat_ice_outer', 'glass_clear', {
        color: pal.ice, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.74, depthWrite: false,
        side: THREE.FrontSide, renderOrder: 4, transparentLayer: 'outer', aoAxis: 'uniform'
    });
    const matIceCore = makeMat('mat_ice_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.42,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.55,
        aoAxis: 'uniform'
    });
    const matMetal = makeMat('mat_frost_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matShaft = makeMat('mat_frost_shaft', 'wood_natural', {
        color: pal.shaft, roughness: 0.74, metalness: 0.02, aoAxis: 'radial_y'
    });
    const matWrap = makeMat('mat_frost_wrap', 'secondary_trim', {
        color: pal.wrap, roughness: 0.80, metalness: 0.03, microKind: 'leather', aoAxis: 'uniform'
    });
    const matVane = makeMat('mat_frost_vane', 'cloth_accent', {
        color: pal.vane, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold', aoAxis: 'uniform'
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier;
        if (matByName.mat_ice_outer) matByName.mat_ice_outer.color.set(p.ice);
        if (matByName.mat_frost_metal) matByName.mat_frost_metal.color.set(p.metal);
        if (matByName.mat_frost_shaft) matByName.mat_frost_shaft.color.set(p.shaft);
        if (matByName.mat_frost_wrap) matByName.mat_frost_wrap.color.set(p.wrap);
        if (matByName.mat_frost_vane) matByName.mat_frost_vane.color.set(p.vane);
        if (matByName.mat_ice_core) {
            matByName.mat_ice_core.color.set(p.core);
            setDayEmissive(matByName.mat_ice_core, p.core, 0.42);
            setNightEmissive(matByName.mat_ice_core, p.core, 1.55);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    const shaftStartZ = -L.halfL + 0.04 * S;
    const shaftEndZ = L.halfL - L.headLen;

    // Stage 3: Tapered Frost-Ash Shaft
    const shaftGeo = makeLatheProfile([
        [0, shaftStartZ],
        [L.rShaft * 0.90, shaftStartZ],
        [L.rShaft, shaftStartZ + 0.08 * S],
        [L.rShaft * 1.05, 0],
        [L.rShaft * 1.12, shaftEndZ],
        [0, shaftEndZ]
    ], 14);
    shaftGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('proj_main_shaft', shaftGeo, matShaft)));
    shaftGeo.dispose();

    // Stage 2: Sculpted Silvered-Steel Ferrule Collar
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 0.95, 0],
        [L.rCollar * 0.94, 0.016 * S],
        [L.rCollar, L.collarLen * 0.52],
        [L.rCollar * 0.80, L.collarLen],
        [0, L.collarLen]
    ], 12));
    collarGeo.rotateX(Math.PI * 0.5);
    const collar = markNamedPart(makeMesh('proj_ferrule_collar', collarGeo, matMetal));
    collar.position.set(0, 0, shaftEndZ - L.collarLen * 0.56);
    spinPivot.add(collar);
    collarGeo.dispose();

    // Stage 1: Sculpted Ice Warhead (3 Structural Variants)
    if (warheadStyle === 'broadhead') {
        const outerGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(L.headLen, 0.068 * S, 0.090 * S, 0.026 * S, 0.42)), 0.16);
        outerGeo.rotateX(Math.PI * 0.5);
        const outerBlade = markNamedPart(makeMesh('proj_warhead_outer', outerGeo, matIceOuter));
        outerBlade.position.set(0, 0, shaftEndZ - 0.006 * S);
        spinPivot.add(outerBlade);
        outerGeo.dispose();

        const coreGeo = makeFaceted(makeDiamondBlade(L.headLen * 0.72, 0.034 * S, 0.046 * S, 0.013 * S, 0.44));
        coreGeo.rotateX(Math.PI * 0.5);
        const coreBlade = markNamedPart(makeMesh('proj_warhead_core', coreGeo, matIceCore));
        coreBlade.position.set(0, 0, shaftEndZ + 0.016 * S);
        spinPivot.add(coreBlade);
        coreGeo.dispose();

        const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.020 * S], [0.066 * S, -0.040 * S], [0.048 * S, 0.032 * S], [0, 0.088 * S]
        ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S }));
        for (const sgn of [-1, 1]) {
            const barb = makeMesh(`proj_warhead_barb_${sgn > 0 ? 'l' : 'r'}`, barbGeo, matIceOuter);
            barb.rotation.set(Math.PI * 0.5, 0, sgn > 0 ? 0 : Math.PI);
            barb.position.set(0, 0, shaftEndZ + 0.052 * S);
            spinPivot.add(barb);
        }
        barbGeo.dispose();

        const spurGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(0.086 * S, 0.022 * S, 0.030 * S, 0.014 * S, 0.35)));
        spurGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const spur = makeMesh(`proj_warhead_spur_${sgn > 0 ? 't' : 'b'}`, spurGeo, matMetal);
            spur.position.set(0, sgn * 0.018 * S, shaftEndZ + 0.014 * S);
            spur.rotation.x = -sgn * 0.24;
            spinPivot.add(spur);
        }
        spurGeo.dispose();
    } else if (warheadStyle === 'armor_piercing') {
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(L.headLen, 0.042 * S, 0.052 * S, 0.032 * S, 0.28)), 0.16);
        spikeGeo.rotateX(Math.PI * 0.5);
        const spike = markNamedPart(makeMesh('proj_warhead_outer', spikeGeo, matIceOuter));
        spike.position.set(0, 0, shaftEndZ - 0.006 * S);
        spinPivot.add(spike);
        spikeGeo.dispose();

        const needleGeo = makeFaceted(makeDiamondBlade(L.headLen * 0.78, 0.020 * S, 0.024 * S, 0.015 * S, 0.30));
        needleGeo.rotateX(Math.PI * 0.5);
        const needle = markNamedPart(makeMesh('proj_warhead_core', needleGeo, matIceCore));
        needle.position.set(0, 0, shaftEndZ + 0.014 * S);
        spinPivot.add(needle);
        needleGeo.dispose();

        const finBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.012 * S], [0.044 * S, -0.024 * S], [0.032 * S, 0.046 * S], [0, 0.115 * S]
        ], 0.009 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S }));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const fb = makeMesh(`proj_bodkin_fin_${i + 1}`, finBladeGeo, matMetal);
            fb.rotation.order = 'ZYX';
            fb.rotation.set(Math.PI * 0.5, 0, a);
            fb.position.set(0, 0, shaftEndZ + 0.032 * S);
            spinPivot.add(fb);
        }
        finBladeGeo.dispose();
    } else {
        const prismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [0.030 * S, 0.022 * S],
            [0.048 * S, 0.088 * S],
            [0.028 * S, 0.165 * S],
            [0, L.headLen]
        ], 6)), 0.18);
        prismGeo.rotateX(Math.PI * 0.5);
        const prism = markNamedPart(makeMesh('proj_warhead_outer', prismGeo, matIceOuter));
        prism.position.set(0, 0, shaftEndZ - 0.004 * S);
        spinPivot.add(prism);
        prismGeo.dispose();

        const heartGeo = makeFaceted(makeLatheProfile([
            [0, 0.022 * S],
            [0.024 * S, 0.084 * S],
            [0.014 * S, 0.145 * S],
            [0, 0.176 * S]
        ], 6));
        heartGeo.rotateX(Math.PI * 0.5);
        const heart = markNamedPart(makeMesh('proj_warhead_core', heartGeo, matIceCore));
        heart.position.set(0, 0, shaftEndZ);
        spinPivot.add(heart);
        heartGeo.dispose();

        const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.022 * S, 0.006 * S], [0.034 * S, 0.068 * S], [0.016 * S, 0.110 * S], [0.010 * S, 0.064 * S]
        ], 0.009 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.002 * S }));
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const claw = makeMesh(`proj_crystal_claw_${i + 1}`, clawGeo, matMetal);
            claw.rotation.order = 'ZYX';
            claw.rotation.set(Math.PI * 0.5, 0, a);
            claw.position.set(Math.cos(a) * 0.014 * S, Math.sin(a) * 0.014 * S, shaftEndZ + 0.006 * S);
            spinPivot.add(claw);
        }
        clawGeo.dispose();
    }

    // Stage 2: Radial Cryo-Vents & Frost Rune Decal
    const ventGeo = makeRecessedPanel(0.022 * S, 0.052 * S, 0.016 * S, 0.004 * S, 0.008 * S, 0.002 * S);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const vent = makeMesh(`proj_collar_vent_${i + 1}`, ventGeo, matMetal);
        vent.position.set(Math.cos(a) * L.rCollar * 0.88, Math.sin(a) * L.rCollar * 0.88, shaftEndZ - 0.014 * S);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    const matFrostDecal = makeCanvasDecal('mat_frost_rune_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F253A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#8FE3FF';
        ctx2d.fillRect(0, 0, w, h * 0.16);
        ctx2d.fillRect(0, h * 0.84, w, h * 0.16);
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.5);
        ctx2d.lineTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.50, h * 0.76);
        ctx2d.closePath();
        ctx2d.stroke();
    }, {
        width: 256, height: 128, roughness: 0.28, metalness: 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.10
    });
    mountSurfaceDecal('proj_frost_rune_decal', collar, matFrostDecal, [0.026 * S, 0.026 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 3: Spiral Leather Grip Wrap, Binding Bands, Fluted Ribs & Frost Nodules
    const wrapPts = [];
    for (let k = 0; k <= 26; k++) {
        const t = k / 26;
        const ang = t * Math.PI * 6.5;
        const r = L.rShaft + 0.003 * S;
        wrapPts.push([Math.cos(ang) * r, Math.sin(ang) * r, -0.11 * S + t * 0.23 * S]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, 0.006 * S, 26, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('proj_shaft_wrap', wrapGeo, matWrap)));
    wrapGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, 0], [L.rShaft, 0], [L.rShaft * 1.34, 0.004 * S],
        [L.rShaft * 1.34, 0.022 * S], [L.rShaft, 0.026 * S], [0, 0.026 * S]
    ], 12);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bz] of [[1, -0.13 * S], [2, 0.125 * S], [3, shaftStartZ + L.vaneLen + 0.02 * S]]) {
        const band = makeMesh(`proj_shaft_band_${bi}`, bandGeo, matMetal);
        band.position.set(0, 0, bz);
        spinPivot.add(band);
    }
    bandGeo.dispose();

    const ribGeo = makeRoundedBox(0.005 * S, 0.005 * S, 0.26 * S, 0.002 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`proj_shaft_rib_${i + 1}`, ribGeo, matMetal);
        rib.position.set(Math.cos(a) * (L.rShaft + 0.0012 * S), Math.sin(a) * (L.rShaft + 0.0012 * S), -0.02 * S);
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    const noduleGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
    for (const [ni, na, nz] of [[1, 0.65, shaftEndZ - L.collarLen * 0.72], [2, 3.85, shaftEndZ - L.collarLen * 0.96]]) {
        const nod = makeMesh(`proj_frost_nodule_${ni}`, noduleGeo, matIceOuter);
        nod.position.set(Math.cos(na) * (L.rShaft * 1.05), Math.sin(na) * (L.rShaft * 1.05), nz);
        nod.rotation.set((rand() - 0.5) * 0.4, (rand() - 0.5) * 0.4, na);
        nod.scale.set(0.85, 1.35, 1.15);
        spinPivot.add(nod);
    }
    noduleGeo.dispose();

    // Stage 4: Helical Canted Crystalline Feather Vanes (4.9 deg) & Recessed Rear Nock
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [L.vaneLen * 0.86, 0],
        [L.vaneLen, 0.048 * S],
        [L.vaneLen * 0.60, 0.060 * S],
        [L.vaneLen * 0.46, 0.038 * S],
        [L.vaneLen * 0.30, 0.054 * S],
        [0.022 * S, 0.022 * S]
    ], 0.006 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    const quillGeo = makeRoundedBox(0.005 * S, 0.007 * S, L.vaneLen * 0.88, 0.002 * S, 1, 2.4);

    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const vane = markNamedPart(makeMesh(`proj_fletching_vane_${i + 1}`, vaneGeo, matVane));
        vane.rotation.order = 'ZYX';
        vane.rotation.set(0.085, 0, ang);
        vane.position.set(Math.cos(ang) * L.rShaft * 0.84, Math.sin(ang) * L.rShaft * 0.84, shaftStartZ + 0.022 * S);
        spinPivot.add(vane);

        const quill = makeMesh(`proj_vane_quill_${i + 1}`, quillGeo, matMetal);
        quill.rotation.order = 'ZYX';
        quill.rotation.set(0, 0, ang);
        quill.position.set(Math.cos(ang) * (L.rShaft + 0.001 * S), Math.sin(ang) * (L.rShaft + 0.001 * S), shaftStartZ + 0.022 * S + L.vaneLen * 0.44);
        spinPivot.add(quill);
    }
    vaneGeo.dispose();
    quillGeo.dispose();

    const nockGeo = makeRecessedPanel(L.rShaft * 2.15, L.rShaft * 2.15, 0.044 * S, 0.005 * S, 0.023 * S, 0.003 * S);
    const nock = markNamedPart(makeMesh('proj_rear_nock', nockGeo, matMetal));
    nock.rotation.y = Math.PI;
    nock.position.set(0, 0, shaftStartZ - 0.015 * S);
    spinPivot.add(nock);
    nockGeo.dispose();

    const nockGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
    const nockGem = makeMesh('proj_nock_frost_gem', nockGemGeo, matIceCore);
    nockGem.position.set(0, L.rShaft * 1.02, shaftStartZ + 0.002 * S);
    spinPivot.add(nockGem);
    nockGemGeo.dispose();

    // Optional Orbiting Frost Halo & Ice Shards (core_pivot)
    if (hasEnergyRing) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, shaftEndZ - 0.028 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -38, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0065 * S, 8, 18);
        const ringMesh = makeMesh('proj_frost_halo_ring', ringGeo, matIceCore, false);
        ringMesh.userData.allowFloat = true;
        corePivot.add(ringMesh);
        ringGeo.dispose();

        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const sh = makeMesh(`proj_frost_shard_${i + 1}`, shardGeo, matIceOuter, false);
            sh.position.set(Math.cos(a) * (L.rRing + 0.010 * S), Math.sin(a) * (L.rRing + 0.010 * S), 0);
            sh.rotation.set(0, 0, a);
            sh.scale.set(0.75, 1.55, 0.75);
            sh.userData.allowFloat = true;
            corePivot.add(sh);
        }
        shardGeo.dispose();
    }

    // Standard Projectile Sockets & Analytical Capsule Collider
    addSocket('nose_hit', animGroup, [0, 0, shaftEndZ + L.headLen], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, shaftStartZ - 0.036 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_projectile_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}