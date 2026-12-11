// Asset: cozy_angler_fishing_rod | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'cozy_angler_fishing_rod',
    name: 'Cozy Angler Fishing Rod',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_tool', 'two_handed_optional', 'rotary_reel', 'energy_core'],
    sceneTags: ['fishing', 'rod', 'angler', 'tool', 'cozy', 'outdoor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'classic_bamboo', options: ['classic_bamboo', 'ocean_cobalt', 'guild_master'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rodLength: { type: 'number', group: 'proportion', default: 1.52, min: 1.24, max: 1.80, step: 0.08 },
        guideCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasBobberRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Bamboo Rod', values: { finish: 'classic_bamboo', accentColor: '', rodLength: 1.52, guideCount: 4, hasBobberRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stream Ultralight', values: { finish: 'classic_bamboo', accentColor: '', rodLength: 1.24, guideCount: 3, hasBobberRig: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Deep-Sea Surf Rod', values: { finish: 'ocean_cobalt', accentColor: '', rodLength: 1.80, guideCount: 5, hasBobberRig: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Starlight Night Angler', values: { finish: 'ocean_cobalt', accentColor: '#00E5FF', rodLength: 1.56, guideCount: 4, hasBobberRig: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Guild Master Casting Rod', values: { finish: 'guild_master', accentColor: '#FF9E2C', rodLength: 1.44, guideCount: 5, hasBobberRig: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['cozy_tackle_box', 'wooden_pier_lantern', 'wicker_fish_creel', 'angler_straw_hat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['classic_bamboo', 'ocean_cobalt', 'guild_master'], 'classic_bamboo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rodLength = clamp(options.rodLength, 1.24, 1.80, 1.52);
    const guideCount = clampInt(options.guideCount, 3, 5, 4);
    const hasBobberRig = options.hasBobberRig !== undefined ? Boolean(options.hasBobberRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, rodLength, guideCount, hasBobberRig, nightMode, scale: S });

    inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'guild_master' ? 'legendary' : finish === 'ocean_cobalt' ? 'epic' : 'rare'
    });

    const PALETTES = {
        classic_bamboo: {
            blank: '#B8844A', cork: '#C89E6B', leather: '#5A3A22', reelBody: '#355E4B',
            brass: '#D4A24C', steel: '#B8C4D0', wrap: '#C93B4B', bobberTop: '#D94343',
            bobberBot: '#FFF6E5', line: '#D8EEFA', glow: '#FF9E2C'
        },
        ocean_cobalt: {
            blank: '#2F6FD6', cork: '#BA9468', leather: '#3A3242', reelBody: '#253954',
            brass: '#C4D0DC', steel: '#D0DCE8', wrap: '#00A8C6', bobberTop: '#FF6B35',
            bobberBot: '#EEF5FB', line: '#C6F2FF', glow: '#00E5FF'
        },
        guild_master: {
            blank: '#6E3B2B', cork: '#B58958', leather: '#472B1B', reelBody: '#3B2C4A',
            brass: '#E0AE50', steel: '#C8D2DC', wrap: '#2F6FD6', bobberTop: '#C93B4B',
            bobberBot: '#FFF6E5', line: '#F2E8CF', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[finish] || PALETTES.classic_bamboo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const buttY = -0.23 * S;
    const seatY = 0.145 * S;
    const foregripTopY = 0.275 * S;
    const blankLen = Math.max(0.82 * S, (rodLength - 0.48) * S);

    const L = strictLayout({
        S,
        buttY,
        seatY,
        foregripTopY,
        blankLen,
        tipFlexZ: (hasBobberRig ? 0.165 : 0.085) * S,
        rCork: 0.025 * S,
        rButt: 0.031 * S,
        rSeat: 0.024 * S,
        rBlankBase: 0.0175 * S,
        rBlankTip: 0.0055 * S,
        reelY: seatY + 0.018 * S,
        reelZ: 0.105 * S,
        reelW: 0.068 * S,
        reelH: 0.082 * S,
        reelD: 0.086 * S,
        rSpool: 0.036 * S,
        spoolLen: 0.056 * S,
        rBobber: 0.032 * S,
        dropLineLen: 0.24 * S,
        guideCount,
        hasBobberRig: hasBobberRig ? 1 : 0
    });

    const evalBlankAt = (t) => {
        const y = (L.foregripTopY - 0.012 * S) + t * L.blankLen;
        const z = Math.pow(t, 2.15) * L.tipFlexZ;
        const r = L.rBlankBase * (1 - t) + L.rBlankTip * t;
        return { y, z, r };
    };

    const matBlank = makeMat('mat_rod_blank', 'primary_surface', { color: pal.blank, roughness: 0.42, metalness: 0.08, microKind: 'wood' });
    const matCork = makeMat('mat_rod_cork', 'wood_natural', { color: pal.cork, roughness: 0.80, metalness: 0.02, microKind: 'cork' });
    const matLeather = makeMat('mat_rod_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather' });
    const matReel = makeMat('mat_rod_reel', 'secondary_trim', { color: pal.reelBody, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.82 });
    const matBrass = makeMat('mat_rod_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_rod_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matWrap = makeMat('mat_rod_wrap', 'cloth_accent', { color: pal.wrap, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold' });
    const matBobberTop = makeMat('mat_rod_bobber_top', 'cloth_accent', { color: pal.bobberTop, roughness: 0.34, metalness: 0.05 });
    const matBobberBot = makeMat('mat_rod_bobber_bot', 'primary_surface', { color: pal.bobberBot, roughness: 0.36, metalness: 0.04 });
    const matLine = makeMat('mat_rod_line', 'glass_clear', { color: pal.line, roughness: 0.24, metalness: 0.12 });
    const matGlow = makeMat('mat_rod_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.classic_bamboo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rod_blank) matByName.mat_rod_blank.color.set(p.blank);
        if (matByName.mat_rod_cork) matByName.mat_rod_cork.color.set(p.cork);
        if (matByName.mat_rod_leather) matByName.mat_rod_leather.color.set(p.leather);
        if (matByName.mat_rod_reel) matByName.mat_rod_reel.color.set(p.reelBody);
        if (matByName.mat_rod_brass) matByName.mat_rod_brass.color.set(p.brass);
        if (matByName.mat_rod_steel) matByName.mat_rod_steel.color.set(p.steel);
        if (matByName.mat_rod_wrap) matByName.mat_rod_wrap.color.set(p.wrap);
        if (matByName.mat_rod_bobber_top) matByName.mat_rod_bobber_top.color.set(p.bobberTop);
        if (matByName.mat_rod_bobber_bot) matByName.mat_rod_bobber_bot.color.set(p.bobberBot);
        if (matByName.mat_rod_glow) {
            matByName.mat_rod_glow.color.set(g);
            setDayEmissive(matByName.mat_rod_glow, g, 0.30);
            setNightEmissive(matByName.mat_rod_glow, g, 1.50);
        }
    });

    // 1. Ergonomic Cork Grip, Fighting Butt & Foregrip
    const gripGeo = makeLatheProfile([
        [0, L.buttY + 0.036 * S],
        [L.rCork * 0.96, L.buttY + 0.036 * S],
        [L.rCork * 1.06, -0.14 * S],
        [L.rCork * 0.94, -0.06 * S],
        [L.rCork * 1.10, 0.0],
        [L.rCork * 1.04, 0.055 * S],
        [L.rCork * 0.92, 0.105 * S],
        [0, 0.105 * S]
    ], 16);
    const gripMesh = markNamedPart(makeMesh('rod_cork_grip', gripGeo, matCork));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rCork * 1.02, -0.155 * S, -0.055 * S, {
        turns: 3.5, samples: 40, thickness: 0.0045 * S, width: 0.015 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('rod_grip_wrap', wrapGeo, matLeather));
    wrapGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.buttY - 0.022 * S],
        [L.rButt * 0.72, L.buttY - 0.020 * S],
        [L.rButt, L.buttY - 0.004 * S],
        [L.rButt * 1.04, L.buttY + 0.018 * S],
        [L.rCork * 1.04, L.buttY + 0.042 * S],
        [0, L.buttY + 0.042 * S]
    ], 16), 0.12);
    animGroup.add(markNamedPart(makeMesh('rod_fighting_butt', buttGeo, matLeather)));
    buttGeo.dispose();

    const buttRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.buttY + 0.032 * S],
        [L.rCork * 1.14, L.buttY + 0.032 * S],
        [L.rCork * 1.16, L.buttY + 0.048 * S],
        [L.rCork * 1.02, L.buttY + 0.052 * S],
        [0, L.buttY + 0.052 * S]
    ], 16), 0.14);
    animGroup.add(makeMesh('rod_butt_collar', buttRingGeo, matBrass));
    buttRingGeo.dispose();

    const seatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.098 * S],
        [L.rSeat * 1.16, 0.098 * S],
        [L.rSeat * 1.18, 0.118 * S],
        [L.rSeat, 0.124 * S],
        [L.rSeat, 0.188 * S],
        [L.rSeat * 1.18, 0.194 * S],
        [L.rSeat * 1.16, 0.214 * S],
        [0, 0.214 * S]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('rod_reel_seat', seatGeo, matBrass)));
    seatGeo.dispose();

    const foregripGeo = makeLatheProfile([
        [0, 0.208 * S],
        [L.rCork * 1.06, 0.210 * S],
        [L.rCork * 1.08, 0.236 * S],
        [L.rCork * 0.90, 0.264 * S],
        [L.rBlankBase * 1.18, L.foregripTopY],
        [0, L.foregripTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('rod_foregrip', foregripGeo, matCork)));
    foregripGeo.dispose();

    const windingCheckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.foregripTopY - 0.008 * S],
        [L.rBlankBase * 1.38, L.foregripTopY - 0.006 * S],
        [L.rBlankBase * 1.24, L.foregripTopY + 0.014 * S],
        [0, L.foregripTopY + 0.014 * S]
    ], 14), 0.14);
    animGroup.add(makeMesh('rod_winding_check', windingCheckGeo, matBrass));
    windingCheckGeo.dispose();

    // 2. Tapered Rod Blank, Ferrules & Tiptop
    const blankPts = [];
    const blankRadii = [];
    const blankSteps = 14;
    for (let i = 0; i <= blankSteps; i++) {
        const pt = evalBlankAt(i / blankSteps);
        blankPts.push([0, pt.y, pt.z]);
        blankRadii.push(pt.r);
    }
    const blankGeo = makeTaperedTube(blankPts, blankRadii, 24, 12, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('rod_blank_shaft', blankGeo, matBlank)));
    blankGeo.dispose();

    for (const [idx, uF] of [0.34, 0.68].entries()) {
        const fPt = evalBlankAt(uF);
        const fNext = evalBlankAt(uF + 0.02);
        const pitch = Math.atan2(fNext.z - fPt.z, fNext.y - fPt.y);
        const ferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.022 * S],
            [fPt.r * 1.36, -0.020 * S],
            [fPt.r * 1.44, 0],
            [fPt.r * 1.36, 0.020 * S],
            [0, 0.022 * S]
        ], 14), 0.14);
        const fer = makeMesh(`rod_ferrule_${idx + 1}`, ferGeo, matBrass);
        fer.position.set(0, fPt.y, fPt.z);
        fer.rotation.x = pitch;
        animGroup.add(fer);
        ferGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, -0.032 * S],
            [fPt.r * 1.24, -0.032 * S],
            [fPt.r * 1.24, -0.018 * S],
            [0, -0.018 * S]
        ], 12);
        const band = makeMesh(`rod_ferrule_wrap_${idx + 1}`, bandGeo, matWrap);
        band.position.set(0, fPt.y, fPt.z);
        band.rotation.x = pitch;
        animGroup.add(band);
        bandGeo.dispose();
    }

    // 3. Chunky Spinning Reel Assembly (Foot, Gearbox, Spool Pivot, Crank Pivot, Depth Crystal)
    const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, -0.044 * S],
        [0.028 * S, -0.044 * S],
        [0.088 * S, -0.014 * S],
        [0.095 * S, 0.024 * S],
        [0.068 * S, 0.030 * S],
        [0.024 * S, 0.044 * S],
        [0.012 * S, 0.044 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const footMesh = markNamedPart(makeMesh('reel_stem_foot', footGeo, matBrass));
    footMesh.position.set(0, L.seatY + 0.008 * S, 0);
    animGroup.add(footMesh);
    footGeo.dispose();

    const reelBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.reelW, L.reelH, L.reelD, 0.016 * S, 2, 2.45), 0.12);
    const reelBody = markNamedPart(makeMesh('reel_gearbox_body', reelBodyGeo, matReel));
    reelBody.position.set(0, L.reelY, L.reelZ);
    animGroup.add(reelBody);
    reelBodyGeo.dispose();

    const dragKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.020 * S, 0],
        [0.022 * S, 0.016 * S],
        [0.016 * S, 0.026 * S],
        [0, 0.028 * S]
    ], 14), 0.14);
    const dragKnob = makeMesh('reel_rear_drag', dragKnobGeo, matBrass);
    dragKnob.position.set(0, L.reelY - L.reelH * 0.44, L.reelZ - 0.004 * S);
    dragKnob.rotation.x = Math.PI;
    animGroup.add(dragKnob);
    dragKnobGeo.dispose();

    const crestMat = makeCanvasDecal('mat_reel_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.reelBody;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.47, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.46, h * 0.5, w * 0.22, h * 0.13, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.64, h * 0.5);
        ctx2d.lineTo(w * 0.80, h * 0.36);
        ctx2d.lineTo(w * 0.80, h * 0.64);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.reelBody;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.34, h * 0.48, w * 0.04, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.35, clipCircle: true });
    mountSurfaceDecal('reel_side_emblem', reelBody, crestMat, [L.reelH * 0.62, L.reelH * 0.62], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.reelY, L.reelZ + L.reelD * 0.48], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    corePivot.add(makeMesh('reel_starlight_crystal', crystalGeo, matGlow, false));
    crystalGeo.dispose();

    const spoolPivot = markNamedPart(mountPivotAtLocal('reel_spool_pivot', animGroup, [0, L.reelY + L.reelH * 0.44, L.reelZ + 0.012 * S], {
        role: 'reel_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const spoolGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSpool, 0],
        [L.rSpool, 0.010 * S],
        [L.rSpool * 0.72, 0.012 * S],
        [L.rSpool * 0.72, L.spoolLen - 0.010 * S],
        [L.rSpool * 0.96, L.spoolLen - 0.008 * S],
        [L.rSpool * 0.96, L.spoolLen],
        [0, L.spoolLen]
    ], 18), 0.14);
    spoolPivot.add(markNamedPart(makeMesh('reel_spool_drum', spoolGeo, matSteel)));
    spoolGeo.dispose();

    const coilGeo = makeLatheProfile([
        [0, 0.011 * S],
        [L.rSpool * 0.88, 0.012 * S],
        [L.rSpool * 0.90, L.spoolLen * 0.5],
        [L.rSpool * 0.88, L.spoolLen - 0.010 * S],
        [0, L.spoolLen - 0.009 * S]
    ], 16);
    spoolPivot.add(makeMesh('reel_line_coil', coilGeo, matLine));
    coilGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.spoolLen - 0.004 * S],
        [L.rSpool * 0.56, L.spoolLen - 0.004 * S],
        [L.rSpool * 0.46, L.spoolLen + 0.014 * S],
        [0, L.spoolLen + 0.016 * S]
    ], 14), 0.14);
    spoolPivot.add(makeMesh('reel_drag_cap', capGeo, matBrass));
    capGeo.dispose();

    const bailGeo = makeTaperedTube([
        [-L.rSpool * 1.14, 0.006 * S, 0],
        [-L.rSpool * 1.06, L.spoolLen * 0.72, L.rSpool * 0.78],
        [0, L.spoolLen + 0.018 * S, L.rSpool * 1.06],
        [L.rSpool * 1.06, L.spoolLen * 0.72, L.rSpool * 0.78],
        [L.rSpool * 1.14, 0.006 * S, 0]
    ], 0.0042 * S, 16, 8, { capEnds: true });
    spoolPivot.add(makeMesh('reel_bail_wire', bailGeo, matSteel));
    bailGeo.dispose();

    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [L.reelW * 0.48, L.reelY, L.reelZ], {
        role: 'crank_handle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const crankShaft = makeStrutBetween('reel_crank_axle', [-0.012 * S, 0, 0], [0.022 * S, 0, 0], 0.009 * S, matSteel, { parent: crankPivot });
    crankShaft.castShadow = true;
    const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.010 * S, -0.012 * S],
        [0.010 * S, -0.012 * S],
        [0.008 * S, 0.068 * S],
        [-0.008 * S, 0.068 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const crankArm = makeMesh('reel_crank_arm', crankArmGeo, matBrass);
    crankArm.position.set(0.022 * S, 0, 0);
    crankPivot.add(crankArm);
    crankArmGeo.dispose();

    const knobGeo = makeLatheProfile([
        [0, 0],
        [0.007 * S, 0],
        [0.014 * S, 0.012 * S],
        [0.015 * S, 0.028 * S],
        [0.010 * S, 0.036 * S],
        [0, 0.038 * S]
    ], 14);
    const crankKnob = markNamedPart(makeMesh('reel_crank_knob', knobGeo, matLeather));
    crankKnob.position.set(0.024 * S, 0.060 * S, 0);
    crankKnob.rotation.z = -Math.PI * 0.5;
    crankPivot.add(crankKnob);
    knobGeo.dispose();

    // 4. Tapered Ceramic Line Guides along +Z
    const guideCenters = [];
    for (let i = 0; i < L.guideCount; i++) {
        const u = 0.22 + (i / Math.max(1, L.guideCount - 1)) * 0.78;
        const pt = evalBlankAt(u);
        const isTip = i === L.guideCount - 1;
        const rRing = (0.022 - (i / Math.max(1, L.guideCount - 1)) * 0.012) * S;
        const rTube = (0.0042 - (i / Math.max(1, L.guideCount - 1)) * 0.0012) * S;
        const standOff = isTip ? (pt.r + rRing + 0.003 * S) : (pt.r + rRing + 0.014 * S);
        const gz = pt.z + standOff;
        const gy = isTip ? pt.y + 0.008 * S : pt.y;
        guideCenters.push([0, gy, gz]);

        const ringGeo = new THREE.TorusGeometry(rRing, rTube, 8, 14);
        const ringMesh = makeMesh(`rod_guide_ring_${i + 1}`, ringGeo, matBrass);
        ringMesh.position.set(0, gy, gz);
        ringMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(ringMesh);
        ringGeo.dispose();

        const footOffY = isTip ? 0.018 * S : 0.022 * S;
        const footPt = evalBlankAt(Math.max(0.05, u - footOffY / L.blankLen));
        makeStrutBetween(`rod_guide_leg_l_${i + 1}`, [0, footPt.y, footPt.z], [-rRing * 0.78, gy, gz], rTube * 0.78, matSteel, { embed: 0.005 * S, parent: animGroup });
        makeStrutBetween(`rod_guide_leg_r_${i + 1}`, [0, footPt.y, footPt.z], [rRing * 0.78, gy, gz], rTube * 0.78, matSteel, { embed: 0.005 * S, parent: animGroup });
    }

    const tipPt = evalBlankAt(1.0);
    const tipCapGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rBlankTip * 1.45, -0.010 * S],
        [L.rBlankTip * 1.35, 0.010 * S],
        [0, 0.014 * S]
    ], 10);
    const tipCap = makeMesh('rod_tiptop_cap', tipCapGeo, matBrass);
    tipCap.position.set(0, tipPt.y, tipPt.z);
    animGroup.add(tipCap);
    tipCapGeo.dispose();

    // 5. Optional Fishing Line, Skinned Drop Line & Vinyl Bobber Rig
    const lastGuide = guideCenters[guideCenters.length - 1];
    if (hasBobberRig) {
        const lineChain = [
            [0, L.reelY + L.reelH * 0.44 + L.spoolLen * 0.55, L.reelZ + L.rSpool * 0.86],
            ...guideCenters
        ];
        for (let i = 0; i < lineChain.length - 1; i++) {
            makeStrutBetween(`rod_main_line_${i + 1}`, lineChain[i], lineChain[i + 1], 0.0018 * S, matLine, { embed: 0.002 * S, radialSeg: 6, shadow: false, parent: animGroup });
        }

        const linePivot = markNamedPart(makeBonePivot('line_pivot', animGroup, [lastGuide[0], lastGuide[1], lastGuide[2]], {
            role: 'fishing_line', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const dropLine = makeSkinnedTube('rod_drop_line', [
            [0, 0, 0],
            [0, -L.dropLineLen * 0.5, 0.012 * S],
            [0, -L.dropLineLen, 0.020 * S]
        ], [0.0022 * S, 0.0020 * S, 0.0020 * S], matLine, {
            boneCount: 3, bonePrefix: 'line', parent: linePivot, radialSeg: 6, shadow: false
        });
        for (const b of dropLine.bones) {
            registerJoint(b, { role: 'fishing_line', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-30, 30] } });
        }

        const bobberTopGeo = makeLatheProfile([
            [0, 0],
            [L.rBobber, 0],
            [L.rBobber * 0.94, L.rBobber * 0.48],
            [L.rBobber * 0.58, L.rBobber * 0.88],
            [L.rBobber * 0.16, L.rBobber * 1.18],
            [0, L.rBobber * 1.24]
        ], 16);
        const bobberTop = markNamedPart(makeMesh('bobber_float_top', bobberTopGeo, matBobberTop));
        bobberTop.position.set(dropLine.tipLocalPos[0], dropLine.tipLocalPos[1] - L.rBobber * 1.05, dropLine.tipLocalPos[2]);
        dropLine.tipBone.add(bobberTop);
        bobberTopGeo.dispose();

        const bobberBotGeo = makeLatheProfile([
            [0, -L.rBobber * 1.12],
            [L.rBobber * 0.18, -L.rBobber * 1.06],
            [L.rBobber * 0.64, -L.rBobber * 0.78],
            [L.rBobber * 0.96, -L.rBobber * 0.36],
            [L.rBobber, 0],
            [0, 0]
        ], 16);
        const bobberBot = makeMesh('bobber_float_bottom', bobberBotGeo, matBobberBot);
        bobberBot.position.copy(bobberTop.position);
        dropLine.tipBone.add(bobberBot);
        bobberBotGeo.dispose();

        const glowTipGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
        const glowTip = makeMesh('bobber_night_beacon', glowTipGeo, matGlow, false);
        glowTip.position.set(bobberTop.position.x, bobberTop.position.y + L.rBobber * 1.28, bobberTop.position.z);
        dropLine.tipBone.add(glowTip);
        glowTipGeo.dispose();

        const hookGeo = makeTaperedTube([
            [0, 0, 0],
            [0, -0.044 * S, 0],
            [0, -0.062 * S, 0.014 * S],
            [0, -0.052 * S, 0.028 * S],
            [0, -0.036 * S, 0.024 * S]
        ], [0.0032 * S, 0.0030 * S, 0.0032 * S, 0.0026 * S, 0.0014 * S], 14, 6, { capEnds: true });
        const hookMesh = markNamedPart(makeMesh('bobber_j_hook', hookGeo, matSteel));
        hookMesh.position.set(bobberTop.position.x, bobberTop.position.y - L.rBobber * 1.05, bobberTop.position.z);
        dropLine.tipBone.add(hookMesh);
        hookGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.11 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [lastGuide[0], lastGuide[1], lastGuide[2]], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([gripMesh, reelBody, tipCap], { name: 'col_fishing_rod_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(reelBody, { name: 'col_fishing_reel', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}