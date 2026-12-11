// Asset: webbed_paw | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi amphibian webbed paw trophy & alchemy reagent pickup.
// Features 4 fanned digits, scalloped lofted webbing, optional bone claws, and brass/leather trophy cuff with decal tag.

export const meta = {
    id: 'webbed_paw',
    name: 'Webbed Paw',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_reagent', 'monster_trophy'],
    sceneTags: ['webbed_paw', 'amphibian', 'monster_drop', 'loot', 'pickup', 'alchemy', 'swamp', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        webSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasTrophyCuff: { type: 'boolean', group: 'structure', default: true },
        hasClaws: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marsh Hunter Trophy', values: { rarity: 'epic', accentColor: '', webSpread: 1.0, hasTrophyCuff: true, hasClaws: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'River Newt Paw', values: { rarity: 'rare', accentColor: '', webSpread: 0.78, hasTrophyCuff: false, hasClaws: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Bog Leviathan Paw', values: { rarity: 'legendary', accentColor: '', webSpread: 1.25, hasTrophyCuff: true, hasClaws: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Mire Paw', values: { rarity: 'epic', accentColor: '#00E5FF', webSpread: 1.08, hasTrophyCuff: true, hasClaws: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wild Abyssal Claw', values: { rarity: 'legendary', accentColor: '#FF3B6B', webSpread: 1.18, hasTrophyCuff: false, hasClaws: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['golden_elixir_flask', 'swamp_frog_companion', 'alchemist_reagent_satchel', 'marsh_troll_club'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeLoftSurface, makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, mountPivotAtLocal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const webSpread = clamp(options.webSpread, 0.75, 1.30, 1.0);
    const hasTrophyCuff = options.hasTrophyCuff !== undefined ? Boolean(options.hasTrophyCuff) : true;
    const hasClaws = options.hasClaws !== undefined ? Boolean(options.hasClaws) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, webSpread, hasTrophyCuff, hasClaws, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { skin: '#3D9970', web: '#78D6A3', pad: '#C9E4C5', claw: '#E8DEC8', leather: '#6E4726', brass: '#B8C4D0', glow: '#00E5FF', tag: '#D9C29C' },
        epic: { skin: '#2F7D57', web: '#6BCB8B', pad: '#D8C798', claw: '#EFE5CF', leather: '#5A3A22', brass: '#D4A24C', glow: '#9CFF2E', tag: '#E2C285' },
        legendary: { skin: '#3A4A8C', web: '#7D6BF0', pad: '#C7B8E8', claw: '#3A414A', leather: '#472B1F', brass: '#E6B84C', glow: '#FF3B6B', tag: '#D4B483' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        webSpread,
        hasTrophyCuff,
        hasClaws,
        palmW: 0.165 * S,
        palmH: 0.088 * S,
        palmL: 0.160 * S,
        wristL: 0.115 * S,
        rWrist: 0.056 * S,
        rDigitBase: 0.024 * S,
        rDigitTip: 0.017 * S,
        digitLenOuter: 0.155 * S,
        digitLenInner: 0.195 * S,
        toePadH: 0.018 * S,
        rClawBase: 0.012 * S,
        rRivet: 0.0075 * S,
        rVial: 0.018 * S
    });

    const matSkin = makeMat('mat_paw_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.42, metalness: 0.04,
        microKind: 'hide_wrinkle', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matWeb = makeMat('mat_paw_web', 'cloth_accent', {
        color: pal.web, roughness: 0.32, metalness: 0.02,
        microKind: 'scales', aoMode: 'warm'
    });
    const matPad = makeMat('mat_paw_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.64, metalness: 0.02,
        aoMode: 'warm'
    });
    const matClaw = makeMat('mat_paw_claw', 'stone_mineral', {
        color: pal.claw, roughness: 0.68, metalness: 0.04,
        microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_cuff_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.78, metalness: 0.02,
        microKind: 'leather'
    });
    const matBrass = makeMat('mat_cuff_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_bio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matTagWood = makeMat('mat_tag_wood', 'wood_natural', {
        color: pal.tag, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });

    const matTagDecal = makeCanvasDecal('mat_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#4A2E19';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#3B6E4C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.18, 0, Math.PI * 2);
        ctx.fill();
        for (const [dx, dy] of [[-0.22, -0.20], [-0.08, -0.27], [0.08, -0.27], [0.22, -0.20]]) {
            ctx.beginPath();
            ctx.arc(w * (0.5 + dx), h * (0.44 + dy), w * 0.055, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#4A2E19';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('REAGENT', w * 0.5, h * 0.84, w - 44);
    }, { size: 256, roughness: 0.70, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_paw_skin) matByName.mat_paw_skin.color.set(p.skin);
        if (matByName.mat_paw_web) matByName.mat_paw_web.color.set(p.web);
        if (matByName.mat_paw_pad) matByName.mat_paw_pad.color.set(p.pad);
        if (matByName.mat_paw_claw) matByName.mat_paw_claw.color.set(p.claw);
        if (matByName.mat_cuff_leather) matByName.mat_cuff_leather.color.set(p.leather);
        if (matByName.mat_cuff_brass) matByName.mat_cuff_brass.color.set(p.brass);
        if (matByName.mat_tag_wood) matByName.mat_tag_wood.color.set(p.tag);
        if (matByName.mat_bio_glow) {
            matByName.mat_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_bio_glow, g, 0.30);
            setNightEmissive(matByName.mat_bio_glow, g, 1.45);
        }
    });

    // 1. Primary Massing: Grounded Heel Pad, Dorsal Palm Bridge & Wrist Stump
    const heelPadGeo = makeSmoothBlob(0.068 * S, { wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.18, scaleY: 0.42, scaleZ: 1.08, seed: 11 });
    const heelPad = markNamedPart(makeMesh('paw_heel_pad', heelPadGeo, matPad));
    heelPad.position.set(0, 0.026 * S, -0.008 * S);
    animGroup.add(heelPad);
    heelPadGeo.dispose();

    const palmLoftPts = [
        [0, 0.056 * S, -L.palmL * 0.56],
        [0, 0.062 * S, -L.palmL * 0.14],
        [0, 0.054 * S, L.palmL * 0.28],
        [0, 0.036 * S, L.palmL * 0.58]
    ];
    const palmLoftStations = [
        { t: 0.0, profile: 'circle', scaleX: L.rWrist * 1.02, scaleY: L.rWrist * 0.90 },
        { t: 0.35, profile: 'circle', scaleX: L.palmW * 0.52, scaleY: L.palmH * 0.52 },
        { t: 0.72, profile: 'circle', scaleX: L.palmW * 0.58, scaleY: L.palmH * 0.44 },
        { t: 1.0, profile: 'circle', scaleX: L.palmW * 0.48, scaleY: L.palmH * 0.28 }
    ];
    const palmGeo = makeLoftSurface(palmLoftPts, palmLoftStations, {
        tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('paw_dorsal_bridge', palmGeo, matSkin)));
    palmGeo.dispose();

    const wristPts = [
        [0, 0.054 * S, -L.palmL * 0.38],
        [0, 0.064 * S, -L.palmL * 0.38 - L.wristL * 0.52],
        [0, 0.074 * S, -L.palmL * 0.38 - L.wristL]
    ];
    const wristGeo = makeTaperedTube(wristPts, [L.rWrist * 1.02, L.rWrist * 0.92, L.rWrist * 0.82], 12, 14, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('paw_wrist_stump', wristGeo, matSkin)));
    wristGeo.dispose();

    const wristCapGeo = makeLatheProfile([
        [0, 0], [L.rWrist * 0.74, 0], [L.rWrist * 0.78, 0.012 * S], [0, 0.016 * S]
    ], 12);
    const wristCap = makeMesh('paw_wrist_cap', wristCapGeo, matPad);
    wristCap.position.set(0, 0.074 * S, -L.palmL * 0.38 - L.wristL + 0.004 * S);
    wristCap.rotation.x = -Math.PI * 0.5 - 0.16;
    animGroup.add(wristCap);
    wristCapGeo.dispose();

    // 2. Four Fanned Amphibian Digits + Toe Pads + Claws / Suction Tips
    const baseAnglesDeg = [40, 14, -14, -40];
    const digitLens = [L.digitLenOuter, L.digitLenInner, L.digitLenInner, L.digitLenOuter];
    const digitSplines = [];

    for (let i = 0; i < 4; i++) {
        const angRad = (baseAnglesDeg[i] * L.webSpread) * (Math.PI / 180);
        const dirX = Math.sin(angRad);
        const dirZ = Math.cos(angRad);
        const len = digitLens[i];

        const baseX = (1.5 - i) * 0.036 * S;
        const baseZ = L.palmL * 0.32 - Math.abs(1.5 - i) * 0.016 * S;
        const baseY = 0.044 * S;

        const pts = [
            [baseX, baseY, baseZ],
            [baseX + dirX * len * 0.34, 0.048 * S, baseZ + dirZ * len * 0.34],
            [baseX + dirX * len * 0.72, 0.032 * S, baseZ + dirZ * len * 0.72],
            [baseX + dirX * len, L.toePadH + 0.004 * S, baseZ + dirZ * len]
        ];
        digitSplines.push({ pts, dirX, dirZ, angRad });

        const digitGeo = makeTaperedTube(
            pts,
            [L.rDigitBase * 1.05, L.rDigitBase * 0.92, L.rDigitTip * 0.94, L.rDigitTip * 1.15],
            14, 10, { capEnds: true }
        );
        animGroup.add(markNamedPart(makeMesh(`paw_digit_${i + 1}`, digitGeo, matSkin)));
        digitGeo.dispose();

        const tipPt = pts[3];
        const toePadGeo = makeSmoothBlob(L.rDigitTip * 1.08, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.08, scaleY: 0.56, scaleZ: 1.16, seed: 30 + i });
        const toePad = makeMesh(`paw_toe_pad_${i + 1}`, toePadGeo, matPad);
        toePad.position.set(tipPt[0], L.toePadH * 0.52, tipPt[2]);
        toePad.rotation.y = angRad;
        animGroup.add(toePad);
        toePadGeo.dispose();

        if (L.hasClaws) {
            const clawPts = [
                [tipPt[0] - dirX * 0.012 * S, tipPt[1] + 0.003 * S, tipPt[2] - dirZ * 0.012 * S],
                [tipPt[0] + dirX * 0.022 * S, tipPt[1] + 0.006 * S, tipPt[2] + dirZ * 0.022 * S],
                [tipPt[0] + dirX * 0.048 * S, 0.007 * S, tipPt[2] + dirZ * 0.048 * S]
            ];
            const clawGeo = makeTaperedTube(clawPts, [L.rClawBase, L.rClawBase * 0.65, 0.0022 * S], 10, 8, { capEnds: true });
            animGroup.add(markNamedPart(makeMesh(`paw_claw_${i + 1}`, clawGeo, matClaw)));
            clawGeo.dispose();

            const kPt = pts[1];
            const spurGeo = makeLatheProfile([
                [0, 0], [0.009 * S, 0], [0.006 * S, 0.014 * S], [0, 0.020 * S]
            ], 8);
            const spur = makeMesh(`paw_knuckle_spur_${i + 1}`, spurGeo, matClaw);
            spur.position.set(kPt[0], kPt[1] + L.rDigitBase * 0.65, kPt[2]);
            spur.rotation.set(-0.35, angRad, (rand() - 0.5) * 0.12);
            animGroup.add(spur);
            spurGeo.dispose();
        } else {
            const bulbGeo = makeSmoothBlob(L.rDigitTip * 1.18, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.22, seed: 50 + i });
            const bulb = makeMesh(`paw_suction_tip_${i + 1}`, bulbGeo, matWeb);
            bulb.position.set(tipPt[0] + dirX * 0.010 * S, tipPt[1] + 0.002 * S, tipPt[2] + dirZ * 0.010 * S);
            bulb.rotation.y = angRad;
            animGroup.add(bulb);
            bulbGeo.dispose();
        }
    }

    // 3. Three Scalloped Interdigital Webbing Membranes + Leading Margin Veins
    const evalDigitAt = (pts, t) => {
        const seg = t * 3;
        const idx = Math.min(2, Math.floor(seg));
        const f = seg - idx;
        const a = pts[idx], b = pts[idx + 1];
        return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
    };

    for (let w = 0; w < 3; w++) {
        const spA = digitSplines[w].pts;
        const spB = digitSplines[w + 1].pts;
        const rA = evalDigitAt(spA, 0.18), rB = evalDigitAt(spB, 0.18);
        const fA = evalDigitAt(spA, 0.86), fB = evalDigitAt(spB, 0.86);

        const webPath = [];
        const webStations = [];
        const veinPts = [];
        const steps = 6;

        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const scallop = 0.24 * Math.sin(Math.PI * u);
            const rx = rA[0] + (rB[0] - rA[0]) * u;
            const ry = rA[1] + (rB[1] - rA[1]) * u;
            const rz = rA[2] + (rB[2] - rA[2]) * u;

            const rawFx = fA[0] + (fB[0] - fA[0]) * u;
            const rawFy = fA[1] + (fB[1] - fA[1]) * u;
            const rawFz = fA[2] + (fB[2] - fA[2]) * u;

            const fx = rawFx + (rx - rawFx) * scallop;
            const fy = rawFy + (ry - rawFy) * scallop;
            const fz = rawFz + (rz - rawFz) * scallop;

            const chord = Math.hypot(fx - rx, fy - ry, fz - rz);
            const domeY = 0.005 * S * Math.sin(Math.PI * u);
            webPath.push([(rx + fx) * 0.5, (ry + fy) * 0.5 + domeY, (rz + fz) * 0.5]);
            webStations.push({
                t: u,
                profile: 'circle',
                scaleX: (0.0082 - 0.0028 * Math.sin(Math.PI * u)) * S,
                scaleY: Math.max(0.012 * S, chord * 0.50)
            });
            veinPts.push([fx, fy + domeY * 0.6, fz]);
        }

        const webGeo = makeLoftSurface(webPath, webStations, {
            tubularSeg: 12, radialSeg: 10, normalHint: [0, 1, 0], smoothCapNormals: true
        });
        animGroup.add(markNamedPart(makeMesh(`paw_web_${w + 1}`, webGeo, matWeb)));
        webGeo.dispose();

        const veinGeo = makeTaperedTube(veinPts, [0.0050 * S, 0.0036 * S, 0.0050 * S], 10, 6, { capEnds: true });
        animGroup.add(makeMesh(`paw_web_vein_${w + 1}`, veinGeo, matSkin));
        veinGeo.dispose();
    }

    // 4. Tertiary Dorsal Scales, Asymmetric Tubercles & Bioluminescent Core Pivot
    for (const [idx, ox, oy, oz, rad] of [
        [1, -0.026, 0.088, -0.014, 0.015],
        [2, 0.032, 0.084, 0.018, 0.013],
        [3, -0.008, 0.082, 0.042, 0.012]
    ]) {
        const ridgeGeo = makeSmoothBlob(rad * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.45, seed: 70 + idx });
        const ridge = makeMesh(`paw_dorsal_ridge_${idx}`, ridgeGeo, matSkin);
        ridge.position.set(ox * S, oy * S, oz * S);
        ridge.rotation.y = (rand() - 0.5) * 0.35;
        animGroup.add(ridge);
        ridgeGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0.008 * S, 0.092 * S, -0.006 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const corePearlGeo = makeSmoothBlob(0.0145 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 91 });
    corePivot.add(markNamedPart(makeMesh('paw_bio_core_gland', corePearlGeo, matGlow, false)));
    corePearlGeo.dispose();

    const dewGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const [di, dx, dy, dz, ds] of [
        [1, -0.036, 0.082, 0.012, 0.92],
        [2, 0.042, 0.078, -0.018, 0.85],
        [3, 0.014, 0.076, 0.048, 0.78],
        [4, -0.022, 0.086, -0.042, 0.80]
    ]) {
        const dew = makeMesh(`paw_dew_gland_${di}`, dewGeo, matGlow, false);
        dew.position.set(dx * S, dy * S, dz * S);
        dew.scale.set(ds, ds * 0.65, ds);
        animGroup.add(dew);
    }
    dewGeo.dispose();

    // 5. Optional Hunter's Trophy Cuff, Rivets, Reagent Tag Decal & Asymmetric Side Vial
    if (L.hasTrophyCuff) {
        const cuffCenterZ = -L.palmL * 0.38 - L.wristL * 0.54;
        const cuffCenterY = 0.064 * S;

        const leatherWrapGeo = makeLatheProfile([
            [L.rWrist * 0.84, -0.040 * S],
            [L.rWrist * 1.14, -0.036 * S],
            [L.rWrist * 1.18, 0],
            [L.rWrist * 1.14, 0.036 * S],
            [L.rWrist * 0.84, 0.040 * S]
        ], 16);
        const leatherWrap = markNamedPart(makeMesh('cuff_leather_wrap', leatherWrapGeo, matLeather));
        leatherWrap.position.set(0, cuffCenterY, cuffCenterZ);
        leatherWrap.rotation.x = Math.PI * 0.5 - 0.16;
        animGroup.add(leatherWrap);
        leatherWrapGeo.dispose();

        const brassCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rWrist * 1.06, -0.014 * S],
            [L.rWrist * 1.26, -0.011 * S],
            [L.rWrist * 1.26, 0.011 * S],
            [L.rWrist * 1.06, 0.014 * S]
        ], 16));
        const brassCollar = markNamedPart(makeMesh('cuff_brass_collar', brassCollarGeo, matBrass));
        brassCollar.position.set(0, cuffCenterY + 0.002 * S, cuffCenterZ + 0.012 * S);
        brassCollar.rotation.x = Math.PI * 0.5 - 0.16;
        animGroup.add(brassCollar);
        brassCollarGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        for (let r = 0; r < 5; r++) {
            const a = -Math.PI * 0.65 + (r / 4) * Math.PI * 1.3;
            const riv = makeMesh(`cuff_rivet_${r + 1}`, rivetGeo, matBrass);
            riv.position.set(
                Math.sin(a) * L.rWrist * 1.25,
                cuffCenterY + 0.002 * S + Math.cos(a) * L.rWrist * 1.25,
                cuffCenterZ + 0.012 * S
            );
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        const cordPts = [];
        for (let k = 0; k <= 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            const r = L.rWrist * 1.20;
            cordPts.push([Math.cos(a) * r, cuffCenterY - 0.003 * S + Math.sin(a) * r, cuffCenterZ - 0.022 * S]);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, 16, 6, { closed: true });
        animGroup.add(makeMesh('cuff_twine_cord', cordGeo, matTagWood));
        cordGeo.dispose();

        // Hanging Alchemy Reagent Tag on Left-Side (+X) anchored via Brass Ring
        const ringPts = [];
        for (let k = 0; k <= 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            ringPts.push([L.rWrist * 1.26 + Math.cos(a) * 0.014 * S, cuffCenterY - 0.018 * S + Math.sin(a) * 0.014 * S, cuffCenterZ + 0.008 * S]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0035 * S, 12, 6, { closed: true });
        animGroup.add(makeMesh('cuff_tag_ring', ringGeo, matBrass));
        ringGeo.dispose();

        const tagGeo = makeRoundedBox(0.068 * S, 0.012 * S, 0.086 * S, 0.004 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('cuff_tag_plaque', tagGeo, matTagWood));
        tagMesh.position.set(L.rWrist * 1.26 + 0.044 * S, 0.012 * S, cuffCenterZ + 0.008 * S);
        tagMesh.rotation.set(0.04, 0.34, -0.06);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('cuff_tag_decal', tagMesh, matTagDecal, [0.056 * S, 0.072 * S], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        // Asymmetric Swamp-Resin Micro-Vial strapped to Right-Side (-X) of Trophy Cuff
        const vialX = -L.rWrist * 1.32;
        const vialY = cuffCenterY + 0.010 * S;
        const vialZ = cuffCenterZ - 0.004 * S;

        const vialGeo = makeLatheProfile([
            [0, -0.026 * S], [L.rVial * 0.85, -0.026 * S], [L.rVial, -0.010 * S],
            [L.rVial * 0.92, 0.016 * S], [L.rVial * 0.56, 0.026 * S], [0, 0.026 * S]
        ], 12);
        const vialMesh = makeMesh('cuff_side_vial_body', vialGeo, matGlow, false);
        vialMesh.position.set(vialX, vialY, vialZ);
        vialMesh.rotation.set(0.28, 0, 0.24);
        animGroup.add(vialMesh);
        vialGeo.dispose();

        const vialCorkGeo = makeLatheProfile([
            [0, 0.022 * S], [L.rVial * 0.52, 0.022 * S], [L.rVial * 0.62, 0.036 * S], [0, 0.038 * S]
        ], 10);
        const vialCork = makeMesh('cuff_side_vial_cork', vialCorkGeo, matLeather);
        vialCork.position.copy(vialMesh.position);
        vialCork.rotation.copy(vialMesh.rotation);
        animGroup.add(vialCork);
        vialCorkGeo.dispose();

        const strapGeo = makeRoundedBox(0.028 * S, 0.010 * S, 0.020 * S, 0.003 * S, 1, 2.2);
        const strapMesh = makeMesh('cuff_side_vial_strap', strapGeo, matBrass);
        strapMesh.position.set(vialX + 0.012 * S, vialY, vialZ);
        strapMesh.rotation.z = 0.24;
        animGroup.add(strapMesh);
        strapGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.palmH * 0.55, L.palmL * 0.12], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_webbed_paw_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}