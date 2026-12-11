// Asset: arcane_wizard_hat | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi wide-brim wizard hat with watertight double-walled skull cavity, 3-bone swaying crooked tip, and hanging arcane star charm.
// Rig: handheld_showcase (attach_root + crest_plume_pivot -> plume_1..3_bone + optional core_pivot).

export const meta = {
    id: 'arcane_wizard_hat',
    name: 'Arcane Wizard Hat',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.38,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'swaying_tip', 'glowing_charm'],
    sceneTags: ['hat', 'wizard', 'mage', 'wearable', 'fantasy', 'headgear', 'arcane'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_indigo', options: ['astral_indigo', 'crimson_alchemist', 'emerald_druid'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.15, step: 0.05 },
        brimRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Astral Archmage',
            values: { colorway: 'astral_indigo', fitClearance: 1.0, brimRatio: 1.0, foldAmount: 0.25, hasRibbon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Cap',
            values: { colorway: 'emerald_druid', fitClearance: 0.95, brimRatio: 0.8, foldAmount: 0.0, hasRibbon: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Alchemist',
            values: { colorway: 'crimson_alchemist', fitClearance: 1.1, brimRatio: 1.25, foldAmount: 0.5, hasRibbon: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Ritual',
            values: { colorway: 'astral_indigo', fitClearance: 1.0, brimRatio: 1.05, foldAmount: 0.35, hasRibbon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Slouched Druid',
            values: { colorway: 'emerald_druid', fitClearance: 1.05, brimRatio: 1.15, foldAmount: 0.85, hasRibbon: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_aegis_wings', 'arcane_spellbook', 'mage_crystal_staff', 'alchemist_satchel_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, registerJoint,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSmoothBlob, makeFaceted, makeFeatherGeo,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_indigo', 'crimson_alchemist', 'emerald_druid'], 'astral_indigo');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.15, 1.0);
    const brimRatio = clamp(options.brimRatio, 0.8, 1.25, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.25);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, brimRatio, foldAmount, hasRibbon, nightMode, scale: S });

    const PALETTES = {
        astral_indigo: {
            felt: '#2E3B6E',
            liner: '#1D2238',
            trim: '#4F63B0',
            leather: '#5A3A22',
            brass: '#D4A24C',
            quill: '#FFF6E5',
            core: '#00E5FF'
        },
        crimson_alchemist: {
            felt: '#7D2636',
            liner: '#2C171E',
            trim: '#C93B4B',
            leather: '#4A2E1B',
            brass: '#D4A24C',
            quill: '#E2C285',
            core: '#FF9E2C'
        },
        emerald_druid: {
            felt: '#2E5E42',
            liner: '#1A2D22',
            trim: '#56A846',
            leather: '#6E4726',
            brass: '#D4A24C',
            quill: '#EEF5FB',
            core: '#6BFFB8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.astral_indigo;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const rInnerXVal = Math.max(0.158 * fitClearance, clr.innerRx || 0.165) * S;
    const rInnerZVal = Math.max(0.168 * fitClearance, clr.innerRz || 0.175) * S;
    const zRatioVal = rInnerZVal / rInnerXVal;
    const rCrownBaseVal = rInnerXVal + 0.022 * S;
    const rBrimOuterVal = rCrownBaseVal + 0.185 * S * brimRatio;
    const coneSplitYVal = (0.255 + 0.045 * brimRatio) * S;

    const L = strictLayout({
        S,
        rInnerX: rInnerXVal,
        rInnerZ: rInnerZVal,
        zRatio: zRatioVal,
        crownClearY: Math.max(0.088, clr.crownClearY || 0.095) * S,
        rCrownBase: rCrownBaseVal,
        rBrimOuter: rBrimOuterVal,
        coneSplitY: coneSplitYVal,
        rConeSplit: rCrownBaseVal * 0.47,
        tipLen: (0.32 + 0.06 * brimRatio) * S,
        bandBotY: 0.026 * S,
        bandTopY: 0.086 * S,
        rMedal: 0.032 * S
    });

    const matFelt = makeMat('mat_hat_felt', 'primary_surface', {
        color: pal.felt, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matLiner = makeMat('mat_hat_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.90, metalness: 0.02, microKind: 'cloth'
    });
    const matLeather = makeMat('mat_hat_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_hat_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.62, metalness: 0.05, microKind: 'cloth_fold'
    });
    const matQuill = makeMat('mat_hat_quill', 'cloth_accent', {
        color: pal.quill, roughness: 0.56, metalness: 0.04, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_hat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_hat_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.15,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_hat_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#1D2238';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F5D57A';
        ctx.beginPath();
        ctx.arc(cx - w * 0.04, cy, r * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1D2238';
        ctx.beginPath();
        ctx.arc(cx + w * 0.08, cy - h * 0.03, r * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        const sx = cx + w * 0.15;
        const sy = cy - h * 0.06;
        const sr = w * 0.11;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? sr : sr * 0.34;
            const px = sx + Math.cos(ang) * rad;
            const py = sy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_indigo;
        if (matByName.mat_hat_felt) matByName.mat_hat_felt.color.set(p.felt);
        if (matByName.mat_hat_liner) matByName.mat_hat_liner.color.set(p.liner);
        if (matByName.mat_hat_leather) matByName.mat_hat_leather.color.set(p.leather);
        if (matByName.mat_hat_trim) matByName.mat_hat_trim.color.set(p.trim);
        if (matByName.mat_hat_quill) matByName.mat_hat_quill.color.set(p.quill);
        if (matByName.mat_hat_brass) matByName.mat_hat_brass.color.set(p.brass);
        if (matByName.mat_hat_core) {
            matByName.mat_hat_core.color.set(p.core);
            setDayEmissive(matByName.mat_hat_core, p.core, 0.35);
            setNightEmissive(matByName.mat_hat_core, p.core, 1.55);
        }
        if (matByName.mat_hat_sigil_decal) {
            setDayEmissive(matByName.mat_hat_sigil_decal, p.core, 0.08);
            setNightEmissive(matByName.mat_hat_sigil_decal, p.core, 0.85);
        }
    });

    const makeEllipticalRingPoints = (rX, yCenter, segCount, waveAmp = 0) => {
        const pts = [];
        for (let i = 0; i < segCount; i++) {
            const a = (i / segCount) * Math.PI * 2;
            const yWave = waveAmp * Math.cos(a * 2);
            pts.push([Math.sin(a) * rX, yCenter + yWave, Math.cos(a) * rX * L.zRatio]);
        }
        return pts;
    };

    const makeCircle2D = (radius, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const makeStar2D = (rOuter, rInner, spikes) => {
        const pts = [];
        for (let i = 0; i < spikes * 2; i++) {
            const a = (i / (spikes * 2)) * Math.PI * 2 - Math.PI * 0.5;
            const r = i % 2 === 0 ? rOuter : rInner;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    // 1. Primary: Watertight Double-Walled Brim + Lower Cone (Zero Skull Clipping)
    const brimSpan = L.rBrimOuter - L.rCrownBase;
    const crownBrimGeo = makeLatheProfile([
        [0, L.crownClearY + 0.008 * S],
        [L.rInnerX * 0.64, L.crownClearY + 0.002 * S],
        [L.rInnerX, L.crownClearY - 0.024 * S],
        [L.rInnerX, -0.004 * S],
        [L.rInnerX + 0.012 * S, -0.013 * S],
        [L.rCrownBase + brimSpan * 0.34, -0.026 * S],
        [L.rCrownBase + brimSpan * 0.78, -0.016 * S],
        [L.rBrimOuter - 0.008 * S, 0.004 * S],
        [L.rBrimOuter, 0.015 * S],
        [L.rBrimOuter - 0.009 * S, 0.026 * S],
        [L.rCrownBase + brimSpan * 0.76, 0.006 * S],
        [L.rCrownBase + brimSpan * 0.32, 0.002 * S],
        [L.rCrownBase + 0.016 * S, 0.014 * S],
        [L.rCrownBase, L.bandBotY],
        [L.rCrownBase * 0.94, L.bandTopY],
        [L.rCrownBase * 0.78, L.coneSplitY * 0.55],
        [L.rCrownBase * 0.65, L.coneSplitY * 0.78],
        [L.rConeSplit, L.coneSplitY],
        [0, L.coneSplitY + 0.009 * S]
    ], lodSeg(30, 18), [1.0, 1.0, L.zRatio]);
    const hatCrownBrim = markNamedPart(makeMesh('hat_crown_brim', crownBrimGeo, matFelt));
    animGroup.add(hatCrownBrim);

    // Inner recessed felt sweatband liner
    const linerGeo = makeLatheProfile([
        [0, L.crownClearY + 0.002 * S],
        [L.rInnerX * 0.72, L.crownClearY - 0.004 * S],
        [L.rInnerX - 0.004 * S, L.crownClearY - 0.026 * S],
        [L.rInnerX - 0.004 * S, 0.002 * S],
        [L.rInnerX + 0.005 * S, 0.002 * S],
        [L.rInnerX + 0.005 * S, L.crownClearY - 0.022 * S],
        [0, L.crownClearY + 0.007 * S]
    ], lodSeg(24, 14), [1.0, 1.0, L.zRatio]);
    animGroup.add(makeMesh('hat_inner_sweatband', linerGeo, matLiner, false));

    // 2. Secondary: Outer Brim Piping, Leather Hatband, Brass Trim Rings & Buckle Assembly
    const brimPipingPts = makeEllipticalRingPoints(L.rBrimOuter - 0.002 * S, 0.015 * S, lodSeg(30, 18), 0.0);
    animGroup.add(markNamedPart(makeMesh('hat_brim_piping', makeTaperedTube(brimPipingPts, 0.0105 * S, lodSeg(30, 18), 8, { closed: true }), matTrim)));

    const bandGeo = makeLatheProfile([
        [0, L.bandBotY + 0.006 * S],
        [L.rCrownBase * 0.88, L.bandBotY],
        [L.rCrownBase + 0.010 * S, L.bandBotY],
        [L.rCrownBase * 0.94 + 0.010 * S, L.bandTopY],
        [L.rCrownBase * 0.84, L.bandTopY],
        [0, L.bandTopY - 0.006 * S]
    ], lodSeg(26, 16), [1.0, 1.0, L.zRatio]);
    animGroup.add(markNamedPart(makeMesh('hat_band_belt', bandGeo, matLeather)));

    const bandTrimBotPts = makeEllipticalRingPoints(L.rCrownBase + 0.012 * S, L.bandBotY + 0.003 * S, lodSeg(26, 16));
    const bandTrimTopPts = makeEllipticalRingPoints(L.rCrownBase * 0.94 + 0.012 * S, L.bandTopY - 0.003 * S, lodSeg(26, 16));
    animGroup.add(makeMesh('hat_band_trim_bot', makeTaperedTube(bandTrimBotPts, 0.006 * S, lodSeg(26, 16), 7, { closed: true }), matBrass));
    animGroup.add(makeMesh('hat_band_trim_top', makeTaperedTube(bandTrimTopPts, 0.006 * S, lodSeg(26, 16), 7, { closed: true }), matBrass));

    // Sculpted fabric crease fold collar at cone-to-tip junction
    const creasePts = makeEllipticalRingPoints(L.rConeSplit + 0.010 * S, L.coneSplitY - 0.014 * S, lodSeg(20, 12), 0.007 * S);
    animGroup.add(makeMesh('hat_crown_crease_fold', makeTaperedTube(creasePts, 0.016 * S, lodSeg(20, 12), 8, { closed: true }), matFelt));

    // Asymmetric Front-Left Brass Buckle & Leather Keeper
    const buckleAz = 0.34;
    const rBandMid = L.rCrownBase * 0.97 + 0.014 * S;
    const buckleGroup = makeGroup('hat_buckle_cluster');
    buckleGroup.position.set(Math.sin(buckleAz) * rBandMid, (L.bandBotY + L.bandTopY) * 0.5, Math.cos(buckleAz) * rBandMid * L.zRatio);
    buckleGroup.rotation.set(-0.14, buckleAz, 0);
    animGroup.add(buckleGroup);

    const bW = 0.068 * S;
    const bH = 0.066 * S;
    const bHoleW = 0.040 * S;
    const bHoleH = 0.042 * S;
    const buckleOuter = [[-bW * 0.5, -bH * 0.5], [bW * 0.5, -bH * 0.5], [bW * 0.5, bH * 0.5], [-bW * 0.5, bH * 0.5]];
    const buckleHole = [[-bHoleW * 0.5, -bHoleH * 0.5], [-bHoleW * 0.5, bHoleH * 0.5], [bHoleW * 0.5, bHoleH * 0.5], [bHoleW * 0.5, -bHoleH * 0.5]];
    buckleGroup.add(markNamedPart(makeMesh('hat_buckle_frame', makeBeveledExtrude(buckleOuter, 0.016 * S, 0.004 * S, { cornerRadius: 0.008 * S, holes: [buckleHole] }), matBrass)));

    const bucklePin = makeMesh('hat_buckle_pin', makeRoundedBox(0.036 * S, 0.009 * S, 0.012 * S, 0.003 * S, 2, 2.3), matBrass);
    bucklePin.position.set(-0.008 * S, 0, 0.004 * S);
    const buckleKeeper = makeMesh('hat_buckle_keeper', makeRoundedBox(0.018 * S, 0.064 * S, 0.020 * S, 0.005 * S, 2, 2.4), matLeather);
    buckleKeeper.position.set(0.052 * S, 0, -0.003 * S);
    const buckleStrapTail = makeMesh('hat_buckle_strap_tail', makeRoundedBox(0.042 * S, 0.048 * S, 0.014 * S, 0.004 * S, 2, 2.3), matLeather);
    buckleStrapTail.position.set(0.074 * S, 0, -0.006 * S);
    buckleStrapTail.rotation.y = 0.24;
    buckleGroup.add(bucklePin, buckleKeeper, buckleStrapTail);

    // 3. Tertiary: Front-Right Arcane Medallion + Decal, Back Stitched Patch, Brim Clasps & Astral Studs
    const medalAz = -0.48;
    const rCrownMid = L.rCrownBase * 0.78 + 0.008 * S;
    const medalGroup = makeGroup('hat_medallion_mount');
    medalGroup.position.set(Math.sin(medalAz) * rCrownMid, L.coneSplitY * 0.56, Math.cos(medalAz) * rCrownMid * L.zRatio);
    medalGroup.rotation.set(-0.34, medalAz, 0);
    animGroup.add(medalGroup);

    const medalMesh = markNamedPart(makeMesh('hat_arcane_sigil_medallion', makeBeveledExtrude(makeCircle2D(L.rMedal, 20), 0.014 * S, 0.004 * S), matBrass));
    medalGroup.add(medalMesh);
    mountSurfaceDecal('hat_sigil_decal', medalMesh, matSigilDecal, [L.rMedal * 1.72, L.rMedal * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Back-left sewn cloth patch + twin brass studs (back_34 detail)
    const patchAz = Math.PI + 0.42;
    const rPatch = L.rCrownBase * 0.74 + 0.008 * S;
    const patchGroup = makeGroup('hat_back_patch_mount');
    patchGroup.position.set(Math.sin(patchAz) * rPatch, L.coneSplitY * 0.60, Math.cos(patchAz) * rPatch * L.zRatio);
    patchGroup.rotation.set(-0.36, patchAz, 0.12);
    animGroup.add(patchGroup);

    patchGroup.add(makeMesh('hat_patch_stitch_back', makeCurvedPatch(0.068 * S, 0.056 * S, 0.010 * S, 0.010 * S, 0.006 * S, { oval: 0.15 }), matTrim));
    for (const [i, sx] of [-0.022 * S, 0.022 * S].entries()) {
        const st = makeMesh(`hat_patch_rivet_${i + 1}`, makeRoundedBox(0.012 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.2), matBrass);
        st.position.set(sx, (i === 0 ? 0.016 : -0.016) * S, 0.005 * S);
        st.rotation.z = i === 0 ? 0.45 : -0.45;
        patchGroup.add(st);
    }

    // Twin side brim reinforcement clasps (left & right)
    for (const [idx, sgn] of [1, -1].entries()) {
        const clasp = makeMesh(`hat_brim_clasp_${idx === 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.022 * S, 0.026 * S, 0.006 * S, 2, 2.4), matBrass);
        clasp.position.set(sgn * (L.rBrimOuter - 0.006 * S), 0.015 * S, 0);
        animGroup.add(clasp);
    }

    // 3 Brass Astral Star Studs around top brim & rear crown (top_down & back_34 polish)
    const starGeo = makeBeveledExtrude(makeStar2D(0.022 * S, 0.009 * S, 4), 0.010 * S, 0.003 * S);
    const starPlacements = [
        { az: -1.15, r: L.rCrownBase + brimSpan * 0.56, y: 0.008 * S, rx: -Math.PI * 0.46 },
        { az: 1.35, r: L.rCrownBase + brimSpan * 0.62, y: 0.009 * S, rx: -Math.PI * 0.46 },
        { az: Math.PI - 0.35, r: L.rCrownBase + brimSpan * 0.54, y: 0.008 * S, rx: -Math.PI * 0.46 }
    ];
    for (let i = 0; i < starPlacements.length; i++) {
        const sp = starPlacements[i];
        const star = makeMesh(`hat_star_stud_${i + 1}`, starGeo, matBrass);
        star.position.set(Math.sin(sp.az) * sp.r, sp.y, Math.cos(sp.az) * sp.r * L.zRatio);
        star.rotation.set(sp.rx, sp.az, 0);
        animGroup.add(star);
    }

    // 4. Articulated 3-Bone Swaying Crooked Wizard Tip (Zeroed Rest Pose + foldAmount Offset Sink)
    const crestPlumePivot = markNamedPart(mountPivotAtLocal('crest_plume_pivot', animGroup, [0, L.coneSplitY - 0.010 * S, 0], {
        role: 'hat_tip',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-28, 35], z: [-28, 28] }
    }));

    const foldPitchRad = -(0.12 + foldAmount * 0.52);
    const foldRollRad = -(0.08 + foldAmount * 0.24);
    const crestPlumeOffset = makeOffsetGroup(crestPlumePivot, 'crest_plume_offset', {
        rot: [foldPitchRad, 0, foldRollRad]
    });

    const droopCurve = 0.075 * S + foldAmount * 0.085 * S;
    const tipPoints = [
        [0, -0.026 * S, 0],
        [0.010 * S, L.tipLen * 0.26, -0.022 * S],
        [-0.026 * S, L.tipLen * 0.56, -0.068 * S - droopCurve * 0.35],
        [-0.068 * S, L.tipLen * 0.80 - droopCurve * 0.25, -0.128 * S - droopCurve * 0.72],
        [-0.105 * S, L.tipLen * 0.90 - droopCurve * 0.65, -0.188 * S - droopCurve]
    ];
    const tipRadii = [
        L.rConeSplit * 0.96,
        L.rConeSplit * 0.70,
        L.rConeSplit * 0.44,
        L.rConeSplit * 0.21,
        0.011 * S
    ];

    const tipRig = makeSkinnedTube('hat_crooked_tip', tipPoints, tipRadii, matFelt, {
        boneCount: 3,
        bonePrefix: 'plume_',
        parent: crestPlumeOffset,
        pinRoot: true,
        tubularSeg: lodSeg(20, 12),
        radialSeg: lodSeg(14, 10)
    });
    for (let i = 0; i < tipRig.bones.length; i++) {
        registerJoint(tipRig.bones[i], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-22, 28], z: [-22, 22] }
        });
    }

    // Brass finial cap at the end of the swaying tip
    const tipCapMount = makeGroup('hat_tip_finial_mount');
    tipCapMount.position.set(tipRig.tipLocalPos[0], tipRig.tipLocalPos[1], tipRig.tipLocalPos[2]);
    tipRig.tipBone.add(tipCapMount);
    tipCapMount.add(markNamedPart(makeMesh('hat_tip_cap_bell', makeLatheProfile([
        [0, -0.016 * S],
        [0.016 * S, -0.012 * S],
        [0.012 * S, 0.008 * S],
        [0.005 * S, 0.022 * S],
        [0, 0.026 * S]
    ], 12), matBrass)));

    // 5. Structure Knob (hasRibbon): Hanging Arcane Crystal Charm (core_pivot) + Feather Quill + Back Silk Ribbons
    if (hasRibbon) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', tipCapMount, [0, -0.048 * S, -0.008 * S], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const bailPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            bailPts.push([Math.cos(a) * 0.012 * S, 0.036 * S + Math.sin(a) * 0.016 * S, 0]);
        }
        corePivot.add(makeMesh('hat_charm_ring', makeTaperedTube(bailPts, 0.0032 * S, 12, 6, { closed: true }), matBrass));

        const crescentPts = [
            [0.006 * S, 0.030 * S],
            [-0.020 * S, 0.024 * S],
            [-0.032 * S, 0.000],
            [-0.020 * S, -0.024 * S],
            [0.006 * S, -0.030 * S],
            [-0.008 * S, -0.016 * S],
            [-0.014 * S, 0.000],
            [-0.008 * S, 0.016 * S]
        ];
        corePivot.add(makeMesh('hat_charm_crescent', makeBeveledExtrude(crescentPts, 0.010 * S, 0.0025 * S), matBrass));

        const crystalMesh = markNamedPart(makeMesh('hat_charm_crystal', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matCore, false));
        crystalMesh.position.set(0.004 * S, 0, 0);
        crystalMesh.scale.set(0.85, 1.35, 0.85);
        corePivot.add(crystalMesh);

        // Asymmetric tucked owl/phoenix feather quill on left hatband
        const quillAz = 0.86;
        const rQuill = L.rCrownBase * 0.96 + 0.010 * S;
        const quillGroup = makeGroup('hat_quill_mount');
        quillGroup.position.set(Math.sin(quillAz) * rQuill, L.bandTopY - 0.016 * S, Math.cos(quillAz) * rQuill * L.zRatio);
        quillGroup.rotation.set(-0.62, quillAz + 0.35, -0.45);
        animGroup.add(quillGroup);

        quillGroup.add(markNamedPart(makeMesh('hat_quill_feather', makeFeatherGeo(0.21 * S, 0.048 * S, 0.008 * S, {
            droop: 0.028 * S, curveX: 0.018 * S, side: 'l', style: 'avian_organic'
        }), matQuill)));
        quillGroup.add(makeMesh('hat_quill_shaft', makeTaperedTube([[0, 0, -0.028 * S], [0, 0, 0.036 * S]], [0.004 * S, 0.0025 * S], 6, 6), matBrass));

        // Back-right ribbon knot + twin cascading silk ribbon tails
        const knotAz = Math.PI - 0.45;
        const rKnot = L.rCrownBase * 0.96 + 0.014 * S;
        const knotGroup = makeGroup('hat_ribbon_knot_mount');
        knotGroup.position.set(Math.sin(knotAz) * rKnot, (L.bandBotY + L.bandTopY) * 0.5, Math.cos(knotAz) * rKnot * L.zRatio);
        knotGroup.rotation.set(0, knotAz, 0);
        animGroup.add(knotGroup);

        knotGroup.add(makeMesh('hat_ribbon_knot', makeSmoothBlob(0.022 * S, { scaleX: 1.3, scaleY: 0.9, scaleZ: 0.85, amp: 0.06 }), matTrim));
        const ribLeftPts = [
            [-0.006 * S, 0, 0],
            [-0.028 * S, -0.024 * S, 0.055 * S],
            [-0.052 * S, -0.042 * S, 0.135 * S],
            [-0.068 * S, -0.072 * S, 0.210 * S]
        ];
        const ribRightPts = [
            [0.008 * S, 0, 0],
            [0.032 * S, -0.018 * S, 0.048 * S],
            [0.058 * S, -0.036 * S, 0.118 * S],
            [0.072 * S, -0.064 * S, 0.180 * S]
        ];
        knotGroup.add(makeMesh('hat_ribbon_tail_l', makeTaperedTube(ribLeftPts, [0.015 * S, 0.017 * S, 0.018 * S, 0.012 * S], 12, 6, { profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0] }), matTrim));
        knotGroup.add(makeMesh('hat_ribbon_tail_r', makeTaperedTube(ribRightPts, [0.014 * S, 0.016 * S, 0.017 * S, 0.011 * S], 12, 6, { profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0] }), matTrim));
    }

    // 6. Mandatory Headgear Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_hat_brim',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.coneSplitY * 0.45, 0],
        halfExtents: [L.rBrimOuter * 0.96, L.coneSplitY * 0.52, L.rBrimOuter * L.zRatio * 0.96],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_hat_tip',
        type: 'capsule',
        parentNode: crestPlumePivot,
        center: [-0.04 * S, L.tipLen * 0.42, -0.08 * S],
        radius: L.rConeSplit * 0.72,
        height: L.tipLen * 0.85,
        axis: 'y',
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}