// Asset: concert_didgeridoo | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted eucalyptus concert didgeridoo on a hardwood acoustic display stand with sliding beeswax drawer, painted ochre bands, leather sling, and stage condenser mic.

export const meta = {
    id: 'concert_didgeridoo',
    name: 'Concert Didgeridoo & Stage Stand',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_display', 'openable_drawer'],
    sceneTags: ['didgeridoo', 'music_stage', 'instrument', 'wood', 'acoustic', 'australian', 'vinyl_chibi'],
    region: ['oceania'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ochre_eucalyptus', options: ['ochre_eucalyptus', 'charcoal_ironbark', 'desert_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.30, step: 0.10 },
        hasStageMic: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ochre Concert Stage', values: { colorway: 'ochre_eucalyptus', accentColor: '', bellFlare: 1.0, hasStageMic: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Acoustic Stand', values: { colorway: 'desert_sandstone', accentColor: '', bellFlare: 0.8, hasStageMic: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Wide-Bell Stage', values: { colorway: 'charcoal_ironbark', accentColor: '', bellFlare: 1.3, hasStageMic: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Spotlight Set', values: { colorway: 'ochre_eucalyptus', accentColor: '#FF9E2C', bellFlare: 1.1, hasStageMic: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gallery Display Only', values: { colorway: 'charcoal_ironbark', accentColor: '#E2C285', bellFlare: 1.2, hasStageMic: false, openAmount: 0.2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['acoustic_stage_cajon', 'concert_djembe_drum', 'stage_condenser_mic_stand', 'wooden_music_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ochre_eucalyptus', 'charcoal_ironbark', 'desert_sandstone'], 'ochre_eucalyptus');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellFlare = clamp(options.bellFlare, 0.80, 1.30, 1.0);
    const hasStageMic = options.hasStageMic !== undefined ? Boolean(options.hasStageMic) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bellFlare, hasStageMic, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ochre_eucalyptus: {
            wood: '#8D5832', stand: '#5C3920', ochre: '#C85428', cream: '#F6E8CC',
            wax: '#C88D2E', leather: '#4B2E1A', brass: '#D4A24C', steel: '#3A414A',
            bore: '#1B1410', glow: '#FF9E2C'
        },
        charcoal_ironbark: {
            wood: '#3E332C', stand: '#2B2420', ochre: '#D96B27', cream: '#FFF4DE',
            wax: '#B87E28', leather: '#5A3A22', brass: '#CFA052', steel: '#4A525E',
            bore: '#141110', glow: '#FFB84D'
        },
        desert_sandstone: {
            wood: '#B47B48', stand: '#6E4726', ochre: '#B83F2A', cream: '#FFF7E8',
            wax: '#D9A03C', leather: '#6A4224', brass: '#C99848', steel: '#434B56',
            bore: '#211812', glow: '#FF8C3B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ochre_eucalyptus;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bellFlare,
        hasStageMic,
        footH: 0.036 * S,
        rFoot: 0.026 * S,
        plinthW: 0.56 * S,
        plinthH: 0.16 * S,
        plinthD: 0.46 * S,
        deckThick: 0.030 * S,
        sideThick: 0.034 * S,
        drawerW: 0.36 * S,
        drawerH: 0.092 * S,
        drawerD: 0.34 * S,
        drawerStroke: 0.22 * S,
        plinthTopY: 0.190 * S,
        rBell: 0.072 * bellFlare * S,
        rMid: 0.039 * S,
        rMouth: 0.028 * S,
        tubeLen: 1.32 * S,
        standSpineH: 0.94 * S
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matEucalyptus = makeMat('mat_eucalyptus_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matStandWood = makeMat('mat_stand_hardwood', 'wood_natural', { color: pal.stand, roughness: 0.68, metalness: 0.03, microKind: 'wood' });
    const matOchre = makeMat('mat_ochre_paint', 'primary_surface', { color: pal.ochre, roughness: 0.86, metalness: 0.0, microKind: 'stone' });
    const matCream = makeMat('mat_cream_paint', 'cloth_accent', { color: pal.cream, roughness: 0.88, metalness: 0.0 });
    const matBeeswax = makeMat('mat_beeswax', 'organic_skin', { color: pal.wax, roughness: 0.44, metalness: 0.02 });
    const matLeather = makeMat('mat_leather_strap', 'secondary_trim', { color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_stage_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matBore = makeMat('mat_bore_dark', 'secondary_trim', { color: pal.bore, roughness: 0.92, metalness: 0.0 });
    const matGlass = makeMat('mat_uplight_lens', 'glass_clear', { color: '#FFF6E5', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.55, depthWrite: false });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalPlaque = makeCanvasDecal('decal_didgeridoo_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B2016';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F6E8CC';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('YIDAKI · DIDGERIDOO', w * 0.5, h * 0.40, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('EUCALYPTUS · KEY OF D', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 160, roughness: 0.32, metalness: 0.42, transparent: false });

    const decalOchreMedallion = makeCanvasDecal('decal_ochre_motif', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.44;
        ctx.fillStyle = '#3B2314';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();
        const ringCols = ['#C85428', '#F6E8CC', '#E2C285', '#C85428'];
        for (let rIdx = 0; rIdx < 4; rIdx++) {
            const rad = rMax * (0.24 + rIdx * 0.21);
            const dots = 8 + rIdx * 6;
            ctx.fillStyle = ringCols[rIdx];
            for (let i = 0; i < dots; i++) {
                const a = (i / dots) * Math.PI * 2;
                ctx.beginPath();
                ctx.arc(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, 5.5 - rIdx * 0.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.fillStyle = '#F6E8CC';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.84, metalness: 0.0, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ochre_eucalyptus;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_eucalyptus_wood) matByName.mat_eucalyptus_wood.color.set(p.wood);
        if (matByName.mat_stand_hardwood) matByName.mat_stand_hardwood.color.set(p.stand);
        if (matByName.mat_ochre_paint) matByName.mat_ochre_paint.color.set(p.ochre);
        if (matByName.mat_cream_paint) matByName.mat_cream_paint.color.set(p.cream);
        if (matByName.mat_beeswax) matByName.mat_beeswax.color.set(p.wax);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_stage_steel) matByName.mat_stage_steel.color.set(p.steel);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.18);
            setNightEmissive(matByName.mat_stage_glow, g, 1.65);
        }
    });

    const alignObjToDir = (obj, dirVec) => {
        const up = new THREE.Vector3(0, 1, 0);
        const q = new THREE.Quaternion().setFromUnitVectors(up, dirVec.clone().normalize());
        obj.quaternion.copy(q);
    };

    const plinthGroup = animGroup;
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.85, 0], [L.rFoot, L.footH * 0.35],
        [L.rFoot * 0.78, L.footH * 0.75], [L.rFoot * 0.92, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matBrass));
            foot.position.set(sx * (L.plinthW * 0.5 - 0.055 * S), 0, sz * (L.plinthD * 0.5 - 0.055 * S));
            plinthGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthBotY = L.footH;
    const plinthBot = markNamedPart(makeMesh('stand_plinth_bottom', makeRoundedBox(L.plinthW, L.deckThick, L.plinthD, 0.010 * S, 2, smoothVal), matStandWood));
    plinthBot.position.set(0, plinthBotY + L.deckThick * 0.5, 0);
    const plinthTop = markNamedPart(makeMesh('stand_plinth_top', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.024 * S, L.deckThick, L.plinthD + 0.024 * S, 0.012 * S, 2, smoothVal)), matStandWood));
    plinthTop.position.set(0, L.plinthTopY - L.deckThick * 0.5, 0);
    plinthGroup.add(plinthBot, plinthTop);

    const cavityH = L.plinthTopY - L.deckThick - (plinthBotY + L.deckThick);
    const cavityCenterY = plinthBotY + L.deckThick + cavityH * 0.5;
    for (const sgn of [-1, 1]) {
        const sideWall = makeMesh(`stand_plinth_side_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(L.sideThick, cavityH + 0.012 * S, L.plinthD - 0.03 * S, 0.008 * S, 1, smoothVal), matStandWood);
        sideWall.position.set(sgn * (L.plinthW * 0.5 - L.sideThick * 0.5 - 0.008 * S), cavityCenterY, 0);
        const cornerTrim = makeMesh(`stand_brass_trim_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, cavityH * 0.72, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
        cornerTrim.position.set(sgn * (L.plinthW * 0.5 - 0.012 * S), cavityCenterY, L.plinthD * 0.5 - 0.018 * S);
        plinthGroup.add(sideWall, cornerTrim);
    }

    const rearPanel = markNamedPart(makeMesh('stand_rear_service_panel', makeRecessedPanel(L.plinthW - L.sideThick * 2 - 0.012 * S, cavityH + 0.008 * S, 0.030 * S, 0.022 * S, 0.016 * S, 0.005 * S), matStandWood));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, cavityCenterY, -L.plinthD * 0.5 + 0.024 * S);
    const rearCableHook = makeMesh('stand_rear_cable_hook', makeRoundedBox(0.068 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.5), matBrass);
    rearCableHook.position.set(-0.12 * S, cavityCenterY, -L.plinthD * 0.5 - 0.008 * S);
    plinthGroup.add(rearPanel, rearCableHook);

    const plaqueFrame = markNamedPart(makeMesh('stand_brass_plaque', makeRoundedBox(0.18 * S, 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.6), matBrass));
    mountOnBounds(plaqueFrame, plinthTop, '+z', 0.003 * S, [0, 0, 0], plinthGroup);
    mountSurfaceDecal('didgeridoo_plaque_decal', plaqueFrame, decalPlaque, [0.162 * S, 0.038 * S], { face: '+z', surfaceOffset: 0.0045 });

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_wax_pivot', plinthGroup, [0, cavityCenterY, L.plinthD * 0.5 - 0.030 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_wax_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('drawer_wax_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matStandWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('drawer_wax_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, smoothVal)), matEucalyptus);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('drawer_wax_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.026 * S);
    const waxPuckGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.024 * S], [0.032 * S, 0.030 * S], [0, 0.030 * S]], 12);
    const spareWaxPuck = makeMesh('drawer_spare_beeswax', waxPuckGeo, matBeeswax);
    spareWaxPuck.position.set(-0.065 * S, -L.drawerH * 0.34, -L.drawerD * 0.42);
    const clothRoll = makeMesh('drawer_polishing_cloth', makeRoundedBox(0.11 * S, 0.028 * S, 0.065 * S, 0.012 * S, 2, 2.3), matCream);
    clothRoll.position.set(0.065 * S, -L.drawerH * 0.32, -L.drawerD * 0.45);
    clothRoll.rotation.y = 0.14;
    drawerOff.add(drawerBox, drawerFront, drawerPull, spareWaxPuck, clothRoll);
    waxPuckGeo.dispose();

    const padGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.118 * S, 0.012 * S], [0.095 * S, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const acousticPad = markNamedPart(makeMesh('stand_acoustic_pad', padGeo, matLeather));
    acousticPad.position.set(-0.05 * S, L.plinthTopY - 0.003 * S, 0.05 * S);
    plinthGroup.add(acousticPad);
    padGeo.dispose();

    const didgePts = [
        [-0.060 * S, L.plinthTopY + 0.078 * S, 0.072 * S],
        [-0.044 * S, L.plinthTopY + 0.255 * S, 0.032 * S],
        [-0.020 * S, L.plinthTopY + 0.470 * S, -0.008 * S],
        [-0.004 * S, L.plinthTopY + 0.700 * S, -0.044 * S],
        [0.018 * S, L.plinthTopY + 0.935 * S, -0.082 * S],
        [0.034 * S, L.plinthTopY + 1.135 * S, -0.116 * S],
        [0.046 * S, L.plinthTopY + 1.295 * S, -0.148 * S]
    ];
    const didgeRadii = [
        L.rBell,
        L.rBell * 0.76,
        L.rMid * 1.18,
        L.rMid * 1.02,
        L.rMid * 0.92,
        L.rMouth * 1.12,
        L.rMouth
    ];

    const evalDidgePt = (t) => {
        const idx = t * (didgePts.length - 1);
        const i0 = Math.min(didgePts.length - 2, Math.floor(idx));
        const f = idx - i0;
        const p0 = didgePts[i0], p1 = didgePts[i0 + 1];
        const r = didgeRadii[i0] + (didgeRadii[i0 + 1] - didgeRadii[i0]) * f;
        const pos = new THREE.Vector3(
            p0[0] + (p1[0] - p0[0]) * f,
            p0[1] + (p1[1] - p0[1]) * f,
            p0[2] + (p1[2] - p0[2]) * f
        );
        const dir = new THREE.Vector3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
        return { pos, dir, r };
    };

    const didgeGeo = makeTaperedTube(didgePts, didgeRadii, 28, 16, { profile: 'round', capEnds: true });
    const didgeBody = markNamedPart(makeMesh('didgeridoo_eucalyptus_body', didgeGeo, matEucalyptus));
    plinthGroup.add(didgeBody);

    const bellEnd = evalDidgePt(0.0);
    const bellLipGeo = makeLatheProfile([
        [0, 0.040 * S],
        [L.rBell * 0.62, 0.040 * S],
        [L.rBell * 0.72, 0.008 * S],
        [L.rBell * 1.04, 0.0],
        [L.rBell * 1.08, 0.018 * S],
        [L.rBell * 0.96, 0.048 * S],
        [0, 0.048 * S]
    ], 18);
    const bellLip = markNamedPart(makeMesh('didgeridoo_bell_rim', bellLipGeo, matOchre));
    bellLip.position.copy(bellEnd.pos).addScaledVector(bellEnd.dir, -0.016 * S);
    alignObjToDir(bellLip, bellEnd.dir);
    const bellBoreGeo = makeLatheProfile([[0, 0], [L.rBell * 0.68, 0], [L.rBell * 0.60, 0.022 * S], [0, 0.022 * S]], 14);
    const bellBore = makeMesh('didgeridoo_bell_bore', bellBoreGeo, matBore);
    bellBore.position.copy(bellEnd.pos).addScaledVector(bellEnd.dir, -0.014 * S);
    alignObjToDir(bellBore, bellEnd.dir);
    plinthGroup.add(bellLip, bellBore);
    bellLipGeo.dispose(); bellBoreGeo.dispose();

    const mouthEnd = evalDidgePt(1.0);
    const waxGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rMouth * 1.18, -0.012 * S],
        [L.rMouth * 1.24, 0.014 * S],
        [L.rMouth * 1.14, 0.038 * S],
        [L.rMouth * 0.72, 0.042 * S],
        [L.rMouth * 0.56, 0.032 * S],
        [0, 0.032 * S]
    ], 16);
    const mouthpiece = markNamedPart(makeMesh('didgeridoo_beeswax_mouthpiece', waxGeo, matBeeswax));
    mouthpiece.position.copy(mouthEnd.pos).addScaledVector(mouthEnd.dir, -0.008 * S);
    alignObjToDir(mouthpiece, mouthEnd.dir);
    const mouthBoreGeo = makeLatheProfile([[0, 0], [L.rMouth * 0.58, 0], [L.rMouth * 0.58, 0.012 * S], [0, 0.012 * S]], 12);
    const mouthBore = makeMesh('didgeridoo_mouth_bore', mouthBoreGeo, matBore);
    mouthBore.position.copy(mouthEnd.pos).addScaledVector(mouthEnd.dir, 0.024 * S);
    alignObjToDir(mouthBore, mouthEnd.dir);
    plinthGroup.add(mouthpiece, mouthBore);
    waxGeo.dispose(); mouthBoreGeo.dispose();

    const bandConfigs = [
        { t: 0.14, h: 0.095 * S, mat: matOchre, name: 'didgeridoo_band_ochre_low' },
        { t: 0.22, h: 0.036 * S, mat: matCream, name: 'didgeridoo_band_cream_low' },
        { t: 0.46, h: 0.110 * S, mat: matOchre, name: 'didgeridoo_band_ochre_mid' },
        { t: 0.55, h: 0.032 * S, mat: matCream, name: 'didgeridoo_band_cream_mid' },
        { t: 0.80, h: 0.072 * S, mat: matOchre, name: 'didgeridoo_band_ochre_top' },
        { t: 0.87, h: 0.024 * S, mat: matBrass, name: 'didgeridoo_collar_brass_top' },
        { t: 0.34, h: 0.022 * S, mat: matBrass, name: 'didgeridoo_collar_brass_low' }
    ];
    for (const bc of bandConfigs) {
        const st = evalDidgePt(bc.t);
        const rBand = st.r + 0.0045 * S;
        const bandGeo = makeLatheProfile([
            [0, -bc.h * 0.5], [rBand * 0.96, -bc.h * 0.5], [rBand, -bc.h * 0.36],
            [rBand, bc.h * 0.36], [rBand * 0.96, bc.h * 0.5], [0, bc.h * 0.5]
        ], 16);
        const bandMesh = markNamedPart(makeMesh(bc.name, bandGeo, bc.mat));
        bandMesh.position.copy(st.pos);
        alignObjToDir(bandMesh, st.dir);
        plinthGroup.add(bandMesh);
        bandGeo.dispose();
    }

    const dotDotGeo = new THREE.SphereGeometry(0.0062 * S, 6, 5);
    const dotBandTs = [0.14, 0.46, 0.80];
    for (const [bi, bt] of dotBandTs.entries()) {
        const st = evalDidgePt(bt);
        const up = st.dir.clone().normalize();
        const ref = Math.abs(up.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
        const sideA = new THREE.Vector3().crossVectors(up, ref).normalize();
        const sideB = new THREE.Vector3().crossVectors(up, sideA).normalize();
        const count = 8;
        for (let di = 0; di < count; di++) {
            const ang = (di / count) * Math.PI * 2 + bi * 0.4;
            const radial = sideA.clone().multiplyScalar(Math.cos(ang)).addScaledVector(sideB, Math.sin(ang));
            const dot = makeMesh(`didgeridoo_dot_${bi}_${di}`, dotDotGeo, di % 2 === 0 ? matCream : matBeeswax, false);
            dot.position.copy(st.pos).addScaledVector(radial, st.r + 0.005 * S);
            plinthGroup.add(dot);
        }
    }
    dotDotGeo.dispose();

    const medallionHostGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.010 * S], [0, 0.010 * S]], 14);
    const medSt = evalDidgePt(0.14);
    const medFrame = makeMesh('didgeridoo_totem_medallion', medallionHostGeo, matStandWood);
    medFrame.position.copy(medSt.pos).add(new THREE.Vector3(0, 0, medSt.r + 0.006 * S));
    medFrame.rotation.x = Math.PI * 0.5 - 0.16;
    plinthGroup.add(medFrame);
    mountSurfaceDecal('didgeridoo_motif_decal', medFrame, decalOchreMedallion, [0.072 * S, 0.072 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });
    medallionHostGeo.dispose();

    const lowCradle = evalDidgePt(0.27);
    const highCradle = evalDidgePt(0.68);
    const spineBasePos = [-0.01 * S, L.plinthTopY - 0.008 * S, -0.155 * S];
    const spineMidPos = [lowCradle.pos.x, lowCradle.pos.y - 0.03 * S, lowCradle.pos.z - 0.105 * S];
    const spineTopPos = [highCradle.pos.x, highCradle.pos.y, highCradle.pos.z - 0.088 * S];

    makeStrutBetween('stand_spine_lower', spineBasePos, spineMidPos, [0.026 * S, 0.023 * S], matStandWood, { parent: plinthGroup, embed: 0.015 * S });
    makeStrutBetween('stand_spine_upper', spineMidPos, spineTopPos, [0.023 * S, 0.019 * S], matStandWood, { parent: plinthGroup, embed: 0.015 * S });

    for (const sgn of [-1, 1]) {
        const legTag = sgn > 0 ? 'l' : 'r';
        const footAnchor = [sgn * 0.16 * S, L.plinthTopY - 0.008 * S, -0.08 * S];
        const midAnchor = [spineMidPos[0] + sgn * 0.015 * S, spineMidPos[1] + 0.08 * S, spineMidPos[2]];
        makeStrutBetween(`stand_aframe_leg_${legTag}`, footAnchor, midAnchor, [0.020 * S, 0.017 * S], matStandWood, { parent: plinthGroup, embed: 0.015 * S });
        const rearAnchor = [sgn * 0.11 * S, L.plinthTopY - 0.008 * S, -0.19 * S];
        makeStrutBetween(`stand_rear_brace_${legTag}`, rearAnchor, [spineTopPos[0], spineTopPos[1] - 0.14 * S, spineTopPos[2]], [0.012 * S, 0.011 * S], matBrass, { parent: plinthGroup, embed: 0.015 * S });
    }

    const buildYoke = (namePrefix, st, spinePt) => {
        const bridgeStart = [spinePt[0], st.pos.y, spinePt[2]];
        const bridgeEnd = [st.pos.x, st.pos.y, st.pos.z - st.r * 0.85];
        makeStrutBetween(`${namePrefix}_stem`, bridgeStart, bridgeEnd, 0.016 * S, matBrass, { parent: plinthGroup, embed: 0.015 * S });
        const rYoke = st.r + 0.014 * S;
        const yokePts = [];
        for (let i = 0; i <= 8; i++) {
            const ang = -Math.PI * 0.72 + (i / 8) * Math.PI * 1.44;
            yokePts.push([
                st.pos.x + Math.sin(ang) * rYoke,
                st.pos.y,
                st.pos.z - Math.cos(ang) * rYoke
            ]);
        }
        const yokeMesh = markNamedPart(makeMesh(`${namePrefix}_yoke`, makeTaperedTube(yokePts, 0.012 * S, 16, 8, { capEnds: true }), matLeather));
        plinthGroup.add(yokeMesh);
    };
    buildYoke('stand_cradle_low', lowCradle, spineMidPos);
    buildYoke('stand_cradle_high', highCradle, spineTopPos);

    const strapTop = evalDidgePt(0.86);
    const strapBot = evalDidgePt(0.34);
    const strapPts = [
        [strapTop.pos.x - strapTop.r * 0.9, strapTop.pos.y, strapTop.pos.z],
        [strapTop.pos.x - 0.11 * S, (strapTop.pos.y + strapBot.pos.y) * 0.5 + 0.10 * S, (strapTop.pos.z + strapBot.pos.z) * 0.5 - 0.02 * S],
        [strapBot.pos.x - 0.12 * S, (strapTop.pos.y + strapBot.pos.y) * 0.5 - 0.10 * S, (strapTop.pos.z + strapBot.pos.z) * 0.5 + 0.01 * S],
        [strapBot.pos.x - strapBot.r * 0.9, strapBot.pos.y, strapBot.pos.z]
    ];
    const slingStrap = markNamedPart(makeMesh('didgeridoo_carrying_strap', makeTaperedTube(strapPts, 0.015 * S, 20, 8, { profile: 'strap', aspect: 0.35, capEnds: true }), matLeather));
    const slingBuckle = makeMesh('didgeridoo_strap_buckle', makeRoundedBox(0.026 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
    slingBuckle.position.set(strapTop.pos.x - 0.112 * S, (strapTop.pos.y + strapBot.pos.y) * 0.5 + 0.08 * S, (strapTop.pos.z + strapBot.pos.z) * 0.5 - 0.02 * S);
    plinthGroup.add(slingStrap, slingBuckle);

    const uplightX = -0.185 * S, uplightZ = 0.135 * S;
    const uplightGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.036 * S, 0.018 * S], [0.028 * S, 0.032 * S], [0, 0.032 * S]
    ], 14);
    const uplightBody = markNamedPart(makeMesh('stage_uplight_housing', uplightGeo, matSteel));
    uplightBody.position.set(uplightX, L.plinthTopY - 0.004 * S, uplightZ);
    uplightBody.rotation.set(-0.28, 0, -0.35);
    const uplightCore = makeMesh('stage_uplight_core', new THREE.SphereGeometry(0.021 * S, 10, 8), matGlow, false);
    uplightCore.position.set(uplightX + 0.008 * S, L.plinthTopY + 0.022 * S, uplightZ - 0.006 * S);
    const uplightLens = makeMesh('stage_uplight_lens', new THREE.SphereGeometry(0.025 * S, 10, 8), matGlass, false);
    uplightLens.position.copy(uplightCore.position);
    plinthGroup.add(uplightBody, uplightCore, uplightLens);
    uplightGeo.dispose();

    if (L.hasStageMic) {
        const micBaseX = 0.19 * S, micBaseZ = 0.08 * S;
        const preampBox = markNamedPart(makeMesh('stage_mic_preamp', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.095 * S, 0.008 * S, 2, smoothVal)), matSteel));
        preampBox.position.set(micBaseX, L.plinthTopY + 0.020 * S, micBaseZ);
        preampBox.rotation.y = -0.22 + (rand() - 0.5) * 0.04;
        const preampLed = makeMesh('stage_preamp_led', new THREE.SphereGeometry(0.006 * S, 6, 6), matGlow, false);
        preampLed.position.set(micBaseX - 0.024 * S, L.plinthTopY + 0.024 * S, micBaseZ + 0.046 * S);
        const gainKnobGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.010 * S, 0.014 * S], [0, 0.014 * S]], 10);
        const gainKnob = makeMesh('stage_preamp_knob', gainKnobGeo, matBrass);
        gainKnob.position.set(micBaseX + 0.018 * S, L.plinthTopY + 0.040 * S, micBaseZ + 0.012 * S);
        plinthGroup.add(preampBox, preampLed, gainKnob);
        gainKnobGeo.dispose();

        const goosePts = [
            [micBaseX, L.plinthTopY + 0.040 * S, micBaseZ - 0.018 * S],
            [micBaseX + 0.028 * S, L.plinthTopY + 0.185 * S, micBaseZ + 0.010 * S],
            [micBaseX - 0.015 * S, L.plinthTopY + 0.280 * S, micBaseZ + 0.065 * S],
            [0.095 * S, L.plinthTopY + 0.240 * S, 0.125 * S]
        ];
        const gooseNeck = markNamedPart(makeMesh('stage_mic_gooseneck', makeTaperedTube(goosePts, 0.0085 * S, 18, 8, { capEnds: true }), matSteel));
        plinthGroup.add(gooseNeck);

        const micPos = new THREE.Vector3(...goosePts[3]);
        const micAim = bellEnd.pos.clone().sub(micPos).normalize();
        const micBodyGeo = makeLatheProfile([
            [0, -0.055 * S], [0.014 * S, -0.055 * S], [0.017 * S, 0.015 * S],
            [0.020 * S, 0.024 * S], [0.019 * S, 0.055 * S], [0, 0.062 * S]
        ], 12);
        const micBody = markNamedPart(makeMesh('stage_condenser_mic', micBodyGeo, matBrass));
        micBody.position.copy(micPos);
        alignObjToDir(micBody, micAim);
        const micGrilleGeo = makeLatheProfile([
            [0, 0.022 * S], [0.021 * S, 0.024 * S], [0.020 * S, 0.058 * S], [0, 0.065 * S]
        ], 12);
        const micGrille = makeMesh('stage_mic_grille', micGrilleGeo, matSteel);
        micGrille.position.copy(micPos);
        alignObjToDir(micGrille, micAim);
        plinthGroup.add(micBody, micGrille);
        micBodyGeo.dispose(); micGrilleGeo.dispose();

        const cablePts = [
            [micBaseX, L.plinthTopY + 0.018 * S, micBaseZ - 0.044 * S],
            [micBaseX - 0.04 * S, L.plinthTopY + 0.006 * S, -0.14 * S],
            [0.02 * S, cavityCenterY + 0.01 * S, -L.plinthD * 0.5 - 0.012 * S],
            [-0.12 * S, cavityCenterY - 0.004 * S, -L.plinthD * 0.5 - 0.014 * S]
        ];
        const xlrCable = makeMesh('stage_xlr_cable', makeTaperedTube(cablePts, 0.0055 * S, 18, 6, { capEnds: true }), matBore);
        plinthGroup.add(xlrCable);
    }

    addSocket('tabletop_center', plinthGroup, [0, L.plinthTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.44], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', plinthGroup, [0.16 * S, L.plinthTopY, -0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinthBot, plinthTop], { name: 'col_didgeridoo_plinth', type: 'box', parentNode: plinthGroup, layer: 'prop' });
    addAutoCollider(didgeBody, { name: 'col_didgeridoo_body', type: 'capsule', parentNode: plinthGroup, axis: 'y', layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}