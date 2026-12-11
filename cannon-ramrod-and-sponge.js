// Asset: cannon_ramrod_and_sponge | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi artillery rammer-sponge stave with brass ferrules, forged worm guard, and skinned lanyard tassel.
export const meta = {
    id: 'cannon_ramrod_and_sponge',
    name: 'Cannon Ramrod & Sponge',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.82, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'artillery_tool', 'energy_core'],
    sceneTags: ['weapon', 'staff', 'ramrod', 'sponge', 'cannon', 'pirate', 'naval', 'artillery', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'royal_navy', options: ['royal_navy', 'pirate_iron', 'gilded_admiral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staveLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.28, max: 1.84, step: 0.08 },
        headCaliber: { type: 'number', group: 'proportion', default: 0.115, min: 0.09, max: 0.145, step: 0.005 },
        hasWormGuard: { type: 'boolean', group: 'structure', default: true },
        hasLanyardTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Royal Navy 12-Pdr', values: { finish: 'royal_navy', accentColor: '', staveLength: 1.56, headCaliber: 0.115, hasWormGuard: true, hasLanyardTassel: true, nightMode: false } },
        compact_min: { label: 'Deck Carronade Rod', values: { finish: 'pirate_iron', accentColor: '', staveLength: 1.28, headCaliber: 0.09, hasWormGuard: false, hasLanyardTassel: false, nightMode: false } },
        grand_max: { label: 'Admiral Heavy Stave', values: { finish: 'gilded_admiral', accentColor: '', staveLength: 1.84, headCaliber: 0.145, hasWormGuard: true, hasLanyardTassel: true, nightMode: false } },
        night_or_state: { label: 'Night Watch Fuse-Rod', values: { finish: 'royal_navy', accentColor: '#00E5FF', staveLength: 1.64, headCaliber: 0.12, hasWormGuard: true, hasLanyardTassel: true, nightMode: true } },
        alt_silhouette: { label: 'Buccaneer Heavy Swab', values: { finish: 'pirate_iron', accentColor: '#FF9E2C', staveLength: 1.44, headCaliber: 0.135, hasWormGuard: false, hasLanyardTassel: true, nightMode: false } }
    },
    relatedAssets: ['naval_deck_cannon', 'iron_cannonball_stack', 'wooden_powder_keg', 'artillery_water_bucket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeSmoothBlob, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['royal_navy', 'pirate_iron', 'gilded_admiral'], 'royal_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staveLength = clamp(options.staveLength, 1.28, 1.84, 1.56);
    const headCaliber = clamp(options.headCaliber, 0.09, 0.145, 0.115);
    const hasWormGuard = options.hasWormGuard !== undefined ? Boolean(options.hasWormGuard) : true;
    const hasLanyardTassel = options.hasLanyardTassel !== undefined ? Boolean(options.hasLanyardTassel) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ finish, accentColor, staveLength, headCaliber, hasWormGuard, hasLanyardTassel, nightMode });

    const rarityMap = { pirate_iron: 'rare', royal_navy: 'epic', gilded_admiral: 'legendary' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'epic' });

    const PALETTES = {
        royal_navy: {
            wood: '#9C6B3F', rammerWood: '#7A4E29', brass: '#D4A24C', iron: '#3E4650',
            leather: '#5A3A22', sponge: '#D9C398', tassel: '#C93B4B', glow: '#FF9E2C'
        },
        pirate_iron: {
            wood: '#7A5230', rammerWood: '#5C3B20', brass: '#B68942', iron: '#353B44',
            leather: '#452C1B', sponge: '#C9B58C', tassel: '#8E323C', glow: '#FF7B29'
        },
        gilded_admiral: {
            wood: '#8C5B34', rammerWood: '#6B4222', brass: '#E2B456', iron: '#46505C',
            leather: '#4E2B22', sponge: '#E6D6B3', tassel: '#2F6FD6', glow: '#FFD15C'
        }
    };
    const pal = PALETTES[finish] || PALETTES.royal_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rammerLen = headCaliber * 1.95;
    const spongeLen = headCaliber * 2.1;
    const halfLen = staveLength * 0.5;
    const offhandY = Math.max(-0.34, -staveLength * 0.215);

    const L = strictLayout({
        staveLen: staveLength,
        halfLen,
        rShaft: 0.022,
        rGrip: 0.026,
        gripLen: 0.24,
        offhandY,
        offhandLen: 0.18,
        rRammer: headCaliber * 0.5,
        rammerLen,
        rammerBaseY: halfLen - rammerLen,
        rammerTopY: halfLen,
        rSponge: headCaliber * 0.62,
        spongeLen,
        spongeTopY: -halfLen + spongeLen,
        spongeBotY: -halfLen,
        beaconY: 0.2,
        plaqueY: halfLen - rammerLen - 0.105,
        rRivet: 0.0075,
        hasWormGuard,
        hasLanyardTassel
    });

    const matWood = makeMat('mat_ramrod_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matRammerWood = makeMat('mat_rammer_wood', 'wood_natural', { color: pal.rammerWood, roughness: 0.68, metalness: 0.04, microKind: 'wood' });
    const matBrass = makeMat('mat_ramrod_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.55, hdrMetalness: 0.9 });
    const matIron = makeMat('mat_ramrod_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matLeather = makeMat('mat_ramrod_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather' });
    const matSponge = makeMat('mat_sponge_fleece', 'primary_surface', { color: pal.sponge, roughness: 0.9, metalness: 0.01, microKind: 'cork' });
    const matTassel = makeMat('mat_lanyard_cloth', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_fuse_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.1, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.royal_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ramrod_wood) matByName.mat_ramrod_wood.color.set(p.wood);
        if (matByName.mat_rammer_wood) matByName.mat_rammer_wood.color.set(p.rammerWood);
        if (matByName.mat_ramrod_brass) matByName.mat_ramrod_brass.color.set(p.brass);
        if (matByName.mat_ramrod_iron) matByName.mat_ramrod_iron.color.set(p.iron);
        if (matByName.mat_ramrod_leather) matByName.mat_ramrod_leather.color.set(p.leather);
        if (matByName.mat_sponge_fleece) matByName.mat_sponge_fleece.color.set(p.sponge);
        if (matByName.mat_lanyard_cloth) matByName.mat_lanyard_cloth.color.set(p.tassel);
        if (matByName.mat_fuse_beacon) {
            matByName.mat_fuse_beacon.color.set(g);
            setDayEmissive(matByName.mat_fuse_beacon, g, 0.32);
            setNightEmissive(matByName.mat_fuse_beacon, g, 1.45);
        }
    });

    const shaftBot = L.spongeTopY - 0.04;
    const shaftTop = L.rammerBaseY + 0.04;
    const shaftGeo = makeLatheProfile([
        [0, shaftBot], [L.rShaft * 0.94, shaftBot],
        [L.rShaft * 0.96, L.offhandY - 0.1], [L.rShaft * 1.05, L.offhandY], [L.rShaft * 0.98, L.offhandY + 0.1],
        [L.rShaft * 1.06, -0.11], [L.rShaft * 1.12, 0], [L.rShaft * 1.06, 0.11],
        [L.rShaft * 0.98, L.plaqueY], [L.rShaft * 1.02, shaftTop], [0, shaftTop]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('stave_shaft_core', shaftGeo, matWood)));
    shaftGeo.dispose();

    const primWrapGeo = wrapRibbonOnSurface(L.rGrip, -L.gripLen * 0.5, L.gripLen * 0.5, {
        turns: 4.5, samples: 44, thickness: 0.006, width: 0.024, embed: 0.002, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_primary_wrap', primWrapGeo, matLeather)));
    primWrapGeo.dispose();

    const makeCollarGeo = (rIn, rOut, h) => bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -h * 0.5], [rIn, -h * 0.5], [rOut * 0.92, -h * 0.42], [rOut, -h * 0.18],
        [rOut, h * 0.18], [rOut * 0.92, h * 0.42], [rIn, h * 0.5], [0, h * 0.5]
    ], 16), 0.12);

    const gripCollarGeo = makeCollarGeo(L.rShaft * 0.92, L.rGrip + 0.009, 0.032);
    for (const [tag, yPos] of [['top', L.gripLen * 0.5 + 0.012], ['bot', -L.gripLen * 0.5 - 0.012]]) {
        const c = makeMesh(`grip_collar_${tag}`, gripCollarGeo, matBrass);
        c.position.set(0, yPos, 0);
        animGroup.add(c);
    }
    gripCollarGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(L.rShaft + 0.003, L.offhandY - L.offhandLen * 0.5, L.offhandY + L.offhandLen * 0.5, {
        turns: 3.5, samples: 36, thickness: 0.0055, width: 0.022, embed: 0.002, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_offhand_wrap', offWrapGeo, matLeather)));
    offWrapGeo.dispose();

    const offCollarGeo = makeCollarGeo(L.rShaft * 0.9, L.rShaft + 0.011, 0.026);
    for (const [tag, yPos] of [['top', L.offhandY + L.offhandLen * 0.5 + 0.01], ['bot', L.offhandY - L.offhandLen * 0.5 - 0.01]]) {
        const fc = makeMesh(`grip_offhand_ferrule_${tag}`, offCollarGeo, matBrass);
        fc.position.set(0, yPos, 0);
        animGroup.add(fc);
    }
    offCollarGeo.dispose();

    const rRam = L.rRammer;
    const ramFerruleH = 0.068;
    const ramFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -ramFerruleH * 0.5], [L.rShaft * 0.92, -ramFerruleH * 0.5],
        [L.rShaft + 0.011, -ramFerruleH * 0.32], [L.rShaft + 0.015, 0],
        [rRam * 0.72, ramFerruleH * 0.38], [rRam * 0.78, ramFerruleH * 0.5], [0, ramFerruleH * 0.5]
    ], 18), 0.14);
    const ramFerrule = markNamedPart(makeMesh('rammer_neck_ferrule', ramFerruleGeo, matBrass));
    ramFerrule.position.set(0, L.rammerBaseY - 0.014, 0);
    animGroup.add(ramFerrule);
    ramFerruleGeo.dispose();

    const hR = L.rammerLen;
    const rammerGeo = makeLatheProfile([
        [0, 0], [rRam * 0.74, 0], [rRam * 0.96, hR * 0.1], [rRam * 1.0, hR * 0.24],
        [rRam * 0.93, hR * 0.5], [rRam * 1.02, hR * 0.78], [rRam * 1.0, hR * 0.9],
        [rRam * 0.88, hR * 0.98], [rRam * 0.52, hR], [rRam * 0.42, hR - 0.012], [0, hR - 0.014]
    ], 20);
    const rammerHead = markNamedPart(makeMesh('rammer_head_wood', rammerGeo, matRammerWood));
    rammerHead.position.set(0, L.rammerBaseY, 0);
    animGroup.add(rammerHead);
    rammerGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.017], [rRam * 0.95, -0.017], [rRam + 0.0085, -0.012],
        [rRam + 0.0095, 0], [rRam + 0.0085, 0.012], [rRam * 0.95, 0.017], [0, 0.017]
    ], 20), 0.14);
    for (const [tag, yFrac] of [['lower', 0.2], ['upper', 0.82]]) {
        const band = makeMesh(`rammer_band_${tag}`, bandGeo, matBrass);
        band.position.set(0, L.rammerBaseY + hR * yFrac, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rRam * 0.56, 0], [rRam * 0.58, 0.011], [rRam * 0.44, 0.016], [0, 0.012]
    ], 16), 0.12);
    const rammerCap = makeMesh('rammer_face_cap', capGeo, matBrass);
    rammerCap.position.set(0, L.rammerTopY - 0.013, 0);
    animGroup.add(rammerCap);
    capGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const riv = makeMesh(`rammer_rivet_${i}`, rivetGeo, matIron);
        riv.position.set(Math.cos(ang) * (rRam + 0.0085), L.rammerBaseY + hR * 0.2, Math.sin(ang) * (rRam + 0.0085));
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.072, 0.044, 0.005, 2, 2.5));
    const plaque = markNamedPart(makeMesh('caliber_plaque_plate', plaqueGeo, matBrass));
    plaque.position.set(L.rShaft + 0.004, L.plaqueY, 0);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const plaqueMat = makeCanvasDecal('mat_caliber_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B241E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('12-PDR', w * 0.5, h * 0.38, w - 40);
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillStyle = '#F2E5C6';
        ctx2d.fillText('NAVAL', w * 0.5, h * 0.7, w - 40);
    }, { width: 256, height: 256, roughness: 0.3, metalness: 0.35 });
    mountSurfaceDecal('caliber_plaque_decal', plaque, plaqueMat, [0.036, 0.058], { face: '+x', surfaceOffset: 0.0045, parent: animGroup });

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.056, 0.046, 0.009, 2, 2.5));
    const bezel = markNamedPart(makeMesh('core_beacon_bezel', bezelGeo, matIron));
    bezel.position.set(0, L.beaconY, L.rShaft * 0.72);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.beaconY, L.rShaft + 0.015], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017, 0)));
    corePivot.add(makeMesh('core_beacon_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const spFerruleH = 0.072;
    const spFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -spFerruleH * 0.5], [L.rSponge * 0.56, -spFerruleH * 0.5],
        [L.rSponge * 0.52, -spFerruleH * 0.25], [L.rShaft + 0.014, spFerruleH * 0.18],
        [L.rShaft + 0.01, spFerruleH * 0.42], [L.rShaft * 0.92, spFerruleH * 0.5], [0, spFerruleH * 0.5]
    ], 18), 0.14);
    const spFerrule = markNamedPart(makeMesh('sponge_neck_ferrule', spFerruleGeo, matBrass));
    spFerrule.position.set(0, L.spongeTopY + 0.014, 0);
    animGroup.add(spFerrule);
    spFerruleGeo.dispose();

    const clampBandGeo = makeCollarGeo(L.rSponge * 0.48, L.rSponge * 0.62, 0.028);
    const clampBand = makeMesh('sponge_clamp_band', clampBandGeo, matIron);
    clampBand.position.set(0, L.spongeTopY - 0.016, 0);
    animGroup.add(clampBand);
    clampBandGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.028, 0.022, 0.005, 2, 2.5));
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`sponge_clamp_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
        lug.position.set(sx * (L.rSponge * 0.62), L.spongeTopY - 0.016, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const spMidY = (L.spongeTopY + L.spongeBotY) * 0.5;
    const spCoreGeo = makeSmoothBlob(L.rSponge, {
        wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.6,
        scaleX: 0.94, scaleY: (L.spongeLen * 0.5) / L.rSponge, scaleZ: 0.94, seed: 11
    });
    const spCore = markNamedPart(makeMesh('sponge_core_body', spCoreGeo, matSponge));
    spCore.position.set(0, spMidY, 0);
    animGroup.add(spCore);
    spCoreGeo.dispose();

    for (let i = 0; i < 8; i++) {
        const tier = i < 4 ? 0 : 1;
        const ang = ((i % 4) / 4) * Math.PI * 2 + tier * (Math.PI * 0.25);
        const yPuff = spMidY + (tier === 0 ? 0.24 : -0.22) * L.spongeLen;
        const rPuff = L.rSponge * (0.5 + (i % 2) * 0.07);
        const pGeo = makeSmoothBlob(rPuff, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.1, scaleX: 1.0, scaleY: 1.16, scaleZ: 1.0, seed: 30 + i * 7 });
        const puff = makeMesh(`sponge_puff_${i}`, pGeo, matSponge);
        const rOff = L.rSponge * 0.54;
        puff.position.set(Math.cos(ang) * rOff, yPuff, Math.sin(ang) * rOff);
        puff.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
        animGroup.add(puff);
        pGeo.dispose();
    }

    const tipPuffGeo = makeSmoothBlob(L.rSponge * 0.66, { wSeg: 12, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 1.06, scaleY: 0.72, scaleZ: 1.06, seed: 91 });
    const tipPuff = makeMesh('sponge_tip_cap', tipPuffGeo, matSponge);
    tipPuff.position.set(0, L.spongeBotY + L.rSponge * 0.42, 0);
    animGroup.add(tipPuff);
    tipPuffGeo.dispose();

    if (L.hasWormGuard) {
        const wormY = L.rammerBaseY - 0.056;
        const wRingGeo = makeCollarGeo(L.rShaft * 0.92, L.rShaft + 0.015, 0.032);
        const wRing = markNamedPart(makeMesh('worm_collar_ring', wRingGeo, matIron));
        wRing.position.set(0, wormY, 0);
        animGroup.add(wRing);
        wRingGeo.dispose();

        const wLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.03, 0.024, 0.005, 2, 2.5));
        for (const sz of [-1, 1]) {
            const wLug = makeMesh(`worm_lug_${sz > 0 ? 'f' : 'b'}`, wLugGeo, matBrass);
            wLug.position.set(0, wormY, sz * (L.rShaft + 0.014));
            animGroup.add(wLug);

            const pts = [];
            for (let k = 0; k <= 8; k++) {
                const t = k / 8;
                const a = (sz > 0 ? 0 : Math.PI) + t * Math.PI * 1.15;
                const rad = L.rShaft + 0.012 + Math.sin(t * Math.PI) * (rRam * 0.62);
                pts.push([Math.sin(a) * rad, wormY + t * (L.rammerLen * 0.56), Math.cos(a) * rad]);
            }
            const tineGeo = makeTaperedTube(pts, [0.009, 0.008, 0.0045], 16, 8, { profile: 'round' });
            animGroup.add(markNamedPart(makeMesh(`worm_tine_${sz > 0 ? 'f' : 'b'}`, tineGeo, matIron)));
            tineGeo.dispose();
        }
        wLugGeo.dispose();
    }

    if (L.hasLanyardTassel) {
        const lanY = -L.gripLen * 0.5 - 0.012;
        const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.032, 0.026, 0.006, 2, 2.5));
        const brk = markNamedPart(makeMesh('lanyard_bracket_plate', brkGeo, matBrass));
        brk.position.set(L.rGrip + 0.012, lanY, 0);
        animGroup.add(brk);
        brkGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.018, 0.005, 6, 12);
        const lanRing = makeMesh('lanyard_ring', ringGeo, matBrass);
        lanRing.position.set(L.rGrip + 0.028, lanY - 0.01, 0);
        lanRing.rotation.y = Math.PI * 0.5;
        animGroup.add(lanRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [L.rGrip + 0.028, lanY - 0.022, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('lanyard_tassel', [
            [0, 0, 0], [0.01, -0.068, -0.008], [0.016, -0.14, -0.014]
        ], [0.014, 0.022, 0.008], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.25
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.rammerTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_ramrod_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}