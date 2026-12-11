// Asset: floating_hit_number | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Sculpted 3D floating combat hit number with daylight-safe backing bezel, crit starburst, and zero-flicker VFX
// Rig: handheld_showcase (float_pivot + billboard_pivot + core_pivot + ring_1_pivot) | Socket: vfx_origin

export const meta = {
    id: 'floating_hit_number',
    name: 'Floating Hit Number',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'handheld_showcase',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_signifier', 'combat_callout', 'floating_vfx', 'night_beacon'],
    sceneTags: ['vfx', 'signifier', 'damage', 'hit', 'crit', 'combat', 'arcade', 'hud'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crit_amber', options: ['crit_amber', 'arcane_cyan', 'heal_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        digitCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCritBurst: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Critical Hit 999!', values: { colorway: 'crit_amber', accentColor: '', scale: 1.0, digitCount: 3, hasCritBurst: true, nightMode: false } },
        compact_min: { label: 'Compact Arcane 75', values: { colorway: 'arcane_cyan', accentColor: '', scale: 0.75, digitCount: 2, hasCritBurst: false, nightMode: false } },
        grand_max: { label: 'Grand Crit 9999!', values: { colorway: 'crit_amber', accentColor: '#FF3B6B', scale: 1.35, digitCount: 4, hasCritBurst: true, nightMode: false } },
        night_or_state: { label: 'Night Arcane Surge', values: { colorway: 'arcane_cyan', accentColor: '#00E5FF', scale: 1.05, digitCount: 3, hasCritBurst: true, nightMode: true } },
        alt_silhouette: { label: 'Heal Pulse +50', values: { colorway: 'heal_emerald', accentColor: '#56A846', scale: 1.15, digitCount: 3, hasCritBurst: false, nightMode: false } }
    },
    relatedAssets: ['quest_exclamation_beacon', 'critical_slash_impact_arc', 'status_buff_aura_ring', 'floating_level_up_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair, makeShockwaveRingGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crit_amber', 'arcane_cyan', 'heal_emerald'], 'crit_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
    const digitCount = clampInt(options.digitCount, 2, 4, 3);
    const hasCritBurst = options.hasCritBurst !== undefined ? Boolean(options.hasCritBurst) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale: scaleVal, digitCount, hasCritBurst, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'vfx_signifier', sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crit_amber: {
            digit: '#FFD147',
            glow: '#FF6B1A',
            bezel: '#D4A24C',
            burst: '#6B221C',
            tag: 'CRIT!',
            chars: ['9', '9', '9', '9'],
            ramp: ['#FFFFFF', '#FFF08A', '#FF6B1A', '#7A0E12']
        },
        arcane_cyan: {
            digit: '#7BE8FF',
            glow: '#00B8FF',
            bezel: '#9BB4CC',
            burst: '#1F2C4D',
            tag: 'ARCANE',
            chars: ['7', '5', '0', '0'],
            ramp: ['#FFFFFF', '#99F6FF', '#2F6FD6', '#1A0B4E']
        },
        heal_emerald: {
            digit: '#86F29B',
            glow: '#3B8C5A',
            bezel: '#C9B368',
            burst: '#1B422C',
            tag: 'HEAL+',
            chars: ['+', '5', '0', '0'],
            ramp: ['#FFFFFF', '#B8FF9E', '#3B8C5A', '#0E3B22']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crit_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = scaleVal;
    const activeChars = pal.chars.slice(0, digitCount);
    const slotCount = activeChars.length + (hasCritBurst ? 0.62 : 0);

    const L = strictLayout({
        S,
        digitW: 0.22 * S,
        digitH: 0.36 * S,
        digitStep: 0.265 * S,
        digitFrontD: 0.056 * S,
        digitShadowD: 0.050 * S,
        badgeW: Math.max(0.76 * S, slotCount * 0.275 * S + 0.22 * S),
        badgeH: 0.54 * S,
        badgeD: 0.058 * S,
        bezelPad: 0.036 * S,
        tagW: 0.44 * S,
        tagH: 0.13 * S,
        tagD: 0.064 * S,
        rCore: 0.115 * S,
        rArcInner: 0.34 * S,
        rArcOuter: 0.48 * S,
        rStarOuter: Math.max(0.56 * S, (slotCount * 0.275 * S + 0.22 * S) * 0.64),
        rStarInner: Math.max(0.38 * S, (slotCount * 0.275 * S + 0.22 * S) * 0.46),
        rSpark: 0.048 * S
    });

    const texArc = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texBurstFlip = makeVfxFlipbookTexture('shockwave_pulse', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_hit_backing', 'stone_mineral', {
        color: '#1A1F28', roughness: 0.88, metalness: 0.04
    });
    const matBezel = makeMat('mat_hit_bezel', 'metal_hardware', {
        color: pal.bezel, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.86
    });
    const matDigitShadow = makeMat('mat_hit_digit_shadow', 'metal_hardware', {
        color: '#202630', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.78
    });
    const matStarburst = makeMat('mat_hit_starburst', 'secondary_trim', {
        color: pal.burst, roughness: 0.70, metalness: 0.08
    });
    const matDigitFront = makeMat('mat_hit_digit_front', 'emissive_core', {
        color: pal.digit, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matVfxArc = makeMat('mat_hit_vfx_arc', 'emissive_core', {
        color: '#FFFFFF', map: texArc, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matVfxBurst = makeMat('mat_hit_vfx_burst', 'emissive_core', {
        color: '#FFFFFF', map: texBurstFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_hit_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_hit_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_hit_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181C24';
        ctx.beginPath();
        ctx.roundRect(8, 10, w - 16, h - 20, 18);
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.strokeStyle = pal.bezel;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = '900 56px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.tag, w * 0.5, h * 0.52, w - 42);
    }, {
        width: 256, height: 128, alphaTest: 0.35, roughness: 0.30, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerMaterialEffect(matVfxArc, {
        scrollUV: [0.45, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.6,
        pulseAmpRange: roleProfile.materialEffects.pulseAmpRange || [0.75, 1.30]
    });
    registerMaterialEffect(matVfxBurst, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 18,
        pulseHz: 2.0,
        pulseAmpRange: [0.75, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crit_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hit_bezel) matByName.mat_hit_bezel.color.set(p.bezel);
        if (matByName.mat_hit_starburst) matByName.mat_hit_starburst.color.set(p.burst);
        if (matByName.mat_hit_digit_front) matByName.mat_hit_digit_front.color.set(p.digit);
        for (const [mName, dInt, nInt] of [
            ['mat_hit_digit_front', 0.68, 1.45],
            ['mat_hit_vfx_arc', 0.75, 1.55],
            ['mat_hit_vfx_burst', 0.80, 1.60],
            ['mat_hit_core_solid', 0.90, 1.75],
            ['mat_hit_halo_blend', 0.60, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: {
            spinRpm: 0, spinAxis: 'y',
            bobAmpMeters: roleProfile.idleMotion.bobAmpMeters || 0.06,
            bobHz: roleProfile.idleMotion.bobHz || 1.15
        }
    }));

    const billboardPivot = markNamedPart(mountPivotAtLocal('billboard_pivot', floatPivot, [0, 0, 0], {
        role: 'billboard_y', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, -L.badgeH * 0.62, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 1.4 }
    }));

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', billboardPivot, [0, 0, -0.092 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 20, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const buildDigitShape = (ch, pad = 0) => {
        const hw = L.digitW * 0.5 + pad;
        const hh = L.digitH * 0.5 + pad;
        const t = 0.066 * S + pad * 0.55;
        if (ch === '0') {
            return {
                pts: [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]],
                holes: [[[-hw + t, -hh + t], [-hw + t, hh - t], [hw - t, hh - t], [hw - t, -hh + t]]]
            };
        }
        if (ch === '+') {
            const arm = t * 0.52;
            const span = hw * 0.96;
            return {
                pts: [
                    [-arm, -span], [arm, -span], [arm, -arm], [span, -arm],
                    [span, arm], [arm, arm], [arm, span], [-arm, span],
                    [-arm, arm], [-span, arm], [-span, -arm], [-arm, -arm]
                ],
                holes: []
            };
        }
        if (ch === '7') {
            return {
                pts: [
                    [-0.062 * S - pad, -hh], [0.016 * S + pad, -hh],
                    [hw, hh - t], [hw, hh], [-hw, hh],
                    [-hw, hh - t], [hw - t * 1.12, hh - t]
                ],
                holes: []
            };
        }
        if (ch === '5') {
            const midY = 0.014 * S;
            const ht = t * 0.5;
            return {
                pts: [
                    [-hw, -hh], [hw, -hh], [hw, midY + ht],
                    [-hw + t, midY + ht], [-hw + t, hh - t], [hw, hh - t],
                    [hw, hh], [-hw, hh], [-hw, midY - ht],
                    [hw - t, midY - ht], [hw - t, -hh + t], [-hw, -hh + t]
                ],
                holes: []
            };
        }
        return {
            pts: [
                [-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh],
                [-hw, -0.016 * S], [hw - t, -0.016 * S],
                [hw - t, -hh + t], [-hw, -hh + t]
            ],
            holes: [[[-hw + t, 0.044 * S], [-hw + t, hh - t], [hw - t, hh - t], [hw - t, 0.044 * S]]]
        };
    };

    const backingGeo = makeRoundedBox(L.badgeW, L.badgeH, L.badgeD, 0.085 * S, { segments: 3, smoothness: 2.3 });
    const backingMesh = markNamedPart(makeMesh('hit_backing_plate', backingGeo, matBacking));
    backingMesh.position.set(0, 0, -0.056 * S);
    backingMesh.userData.allowFloat = true;
    billboardPivot.add(backingMesh);
    backingGeo.dispose();

    const bezelGeo = makeRoundedBox(L.badgeW + L.bezelPad * 2, L.badgeH + L.bezelPad * 2, L.badgeD * 0.74, 0.098 * S, { segments: 3, smoothness: 2.2 });
    const bezelMesh = markNamedPart(makeMesh('hit_bezel_frame', bezelGeo, matBezel));
    bezelMesh.position.set(0, 0, -0.064 * S);
    bezelMesh.userData.allowFloat = true;
    billboardPivot.add(bezelMesh);
    bezelGeo.dispose();

    const rearMedallionGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.18 * S, 0.016 * S], [0.14 * S, 0.036 * S], [0, 0.042 * S]
    ], 18);
    rearMedallionGeo.rotateX(-Math.PI * 0.5);
    const rearMedallion = markNamedPart(makeMesh('hit_rear_medallion', rearMedallionGeo, matBezel));
    rearMedallion.position.set(0, 0, -0.082 * S);
    rearMedallion.userData.allowFloat = true;
    billboardPivot.add(rearMedallion);
    rearMedallionGeo.dispose();

    const rearRibGeo = makeRoundedBox(L.badgeW * 0.28, 0.048 * S, 0.026 * S, 0.010 * S, { segments: 2, smoothness: 2.2 });
    for (const [idx, sgn] of [-1, 1].entries()) {
        const rib = makeMesh(`hit_rear_rib_${idx === 0 ? 'l' : 'r'}`, rearRibGeo, matDigitShadow);
        rib.position.set(sgn * L.badgeW * 0.29, 0, -0.088 * S);
        rib.userData.allowFloat = true;
        billboardPivot.add(rib);
    }
    rearRibGeo.dispose();

    const topBarGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.024 * S, { segments: 2, smoothness: 2.3 });
    const topBar = markNamedPart(makeMesh('hit_top_bar', topBarGeo, matBezel));
    topBar.position.set(0, L.badgeH * 0.5 + 0.068 * S, -0.024 * S);
    topBar.userData.allowFloat = true;
    billboardPivot.add(topBar);
    topBarGeo.dispose();

    const tagDecal = mountSurfaceDecal('hit_tag_decal', topBar, matTagDecal, [L.tagW * 0.88, L.tagH * 0.78], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: billboardPivot
    });
    if (tagDecal) tagDecal.userData.allowFloat = true;

    const ptrPts = [
        [0, -0.145 * S], [0.115 * S, 0.035 * S], [-0.115 * S, 0.035 * S]
    ];
    const ptrGeo = makeBeveledExtrude(ptrPts, 0.046 * S, 0.010 * S, { cornerRadius: 0.012 * S, bevelSegments: 2 });
    const ptrMesh = markNamedPart(makeMesh('hit_bottom_pointer', ptrGeo, matBezel));
    ptrMesh.position.set(0, -L.badgeH * 0.5 - 0.024 * S, -0.046 * S);
    ptrMesh.userData.allowFloat = true;
    billboardPivot.add(ptrMesh);
    ptrGeo.dispose();

    const totalRowW = (slotCount - 1) * L.digitStep;
    const startX = -totalRowW * 0.5;

    for (let i = 0; i < activeChars.length; i++) {
        const ch = activeChars[i];
        const xPos = startX + i * L.digitStep;
        const yOff = ((i % 2 === 0) ? 0.012 : -0.010) * S;
        const tiltZ = ((i % 2 === 0) ? 0.045 : -0.035);

        const shSpec = buildDigitShape(ch, 0.012 * S);
        const shGeo = makeBeveledExtrude(shSpec.pts, L.digitShadowD, 0.008 * S, {
            cornerRadius: 0.018 * S, bevelSegments: 2, holes: shSpec.holes
        });
        const shMesh = makeMesh(`hit_digit_${i + 1}_shadow`, shGeo, matDigitShadow);
        shMesh.position.set(xPos, yOff, -0.004 * S);
        shMesh.rotation.z = tiltZ;
        shMesh.userData.allowFloat = true;
        billboardPivot.add(shMesh);
        shGeo.dispose();

        const frSpec = buildDigitShape(ch, 0);
        const frGeo = makeBeveledExtrude(frSpec.pts, L.digitFrontD, 0.012 * S, {
            cornerRadius: 0.020 * S, bevelSegments: 2, holes: frSpec.holes
        });
        const frMesh = markNamedPart(makeMesh(`hit_digit_${i + 1}_front`, frGeo, matDigitFront));
        frMesh.position.set(xPos, yOff, 0.044 * S);
        frMesh.rotation.z = tiltZ;
        frMesh.userData.allowFloat = true;
        billboardPivot.add(frMesh);
        frGeo.dispose();
    }

    if (hasCritBurst) {
        const starPts = [];
        const spikes = 10;
        for (let k = 0; k < spikes * 2; k++) {
            const ang = (k / (spikes * 2)) * Math.PI * 2 + Math.PI * 0.1;
            const isOut = k % 2 === 0;
            const rx = isOut ? L.rStarOuter : L.rStarInner;
            const ry = isOut ? L.badgeH * 0.88 : L.badgeH * 0.56;
            starPts.push([Math.cos(ang) * rx, Math.sin(ang) * ry]);
        }
        const starGeo = makeBeveledExtrude(starPts, 0.034 * S, 0.008 * S, { cornerRadius: 0.012 * S, bevelSegments: 2 });
        const starMesh = markNamedPart(makeMesh('hit_crit_starburst', starGeo, matStarburst));
        starMesh.position.set(0, 0, -0.098 * S);
        starMesh.userData.allowFloat = true;
        billboardPivot.add(starMesh);
        starGeo.dispose();

        const exclX = startX + activeChars.length * L.digitStep - 0.03 * S;
        const exclBarPts = [
            [-0.028 * S, -0.05 * S], [0.028 * S, -0.05 * S],
            [0.044 * S, 0.185 * S], [-0.044 * S, 0.185 * S]
        ];
        const exclBarShGeo = makeBeveledExtrude(exclBarPts, L.digitShadowD, 0.009 * S, { cornerRadius: 0.012 * S, bevelSegments: 2 });
        const exclBarSh = makeMesh('hit_excl_bar_shadow', exclBarShGeo, matDigitShadow);
        exclBarSh.position.set(exclX, 0.02 * S, -0.004 * S);
        exclBarSh.rotation.z = -0.10;
        exclBarSh.userData.allowFloat = true;
        billboardPivot.add(exclBarSh);
        exclBarShGeo.dispose();

        const exclBarFrGeo = makeBeveledExtrude(exclBarPts, L.digitFrontD, 0.011 * S, { cornerRadius: 0.012 * S, bevelSegments: 2 });
        const exclBarFr = markNamedPart(makeMesh('hit_excl_bar_front', exclBarFrGeo, matDigitFront));
        exclBarFr.position.set(exclX, 0.02 * S, 0.046 * S);
        exclBarFr.rotation.z = -0.10;
        exclBarFr.scale.set(0.88, 0.92, 1.0);
        exclBarFr.userData.allowFloat = true;
        billboardPivot.add(exclBarFr);
        exclBarFrGeo.dispose();

        const exclDotShGeo = makeRoundedBox(0.088 * S, 0.088 * S, L.digitShadowD, 0.026 * S, { segments: 2, smoothness: 2.3 });
        const exclDotSh = makeMesh('hit_excl_dot_shadow', exclDotShGeo, matDigitShadow);
        exclDotSh.position.set(exclX - 0.018 * S, -0.132 * S, -0.004 * S);
        exclDotSh.userData.allowFloat = true;
        billboardPivot.add(exclDotSh);
        exclDotShGeo.dispose();

        const exclDotFrGeo = makeRoundedBox(0.070 * S, 0.070 * S, L.digitFrontD, 0.022 * S, { segments: 2, smoothness: 2.3 });
        const exclDotFr = makeMesh('hit_excl_dot_front', exclDotFrGeo, matDigitFront);
        exclDotFr.position.set(exclX - 0.018 * S, -0.132 * S, 0.046 * S);
        exclDotFr.userData.allowFloat = true;
        billboardPivot.add(exclDotFr);
        exclDotFrGeo.dispose();

        for (const [bIdx, sgn] of [-1, 1].entries()) {
            const boltGeo = makeLightningBoltGeo(
                [sgn * L.badgeW * 0.44, -0.06 * S, -0.04 * S],
                [sgn * (L.badgeW * 0.68), 0.24 * S, 0.02 * S],
                { segments: 6, jaggedness: 0.055 * S, radius: 0.016 * S, branches: 1, seed: 31 + bIdx * 17 }
            );
            const boltMesh = makeMesh(`hit_crit_bolt_${bIdx === 0 ? 'l' : 'r'}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            billboardPivot.add(boltMesh);
            boltGeo.dispose();
        }

        const burstRingGeo = new THREE.RingGeometry(L.rArcInner * 0.92, L.rArcOuter * 1.18, 28);
        const burstRing = markNamedPart(makeMesh('hit_flipbook_burst', burstRingGeo, matVfxBurst, false));
        burstRing.position.set(0, 0, -0.028 * S);
        burstRing.userData.allowFloat = true;
        ringPivot.add(burstRing);
        burstRingGeo.dispose();

        const critShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 0)));
        for (let c = 0; c < 4; c++) {
            const ca = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cs = makeMesh(`hit_crit_shard_${c + 1}`, critShardGeo, matBezel);
            cs.position.set(Math.cos(ca) * L.rStarOuter * 0.92, Math.sin(ca) * L.badgeH * 0.78, -0.03 * S);
            cs.rotation.set(0.35, ca, 0.25);
            cs.userData.allowFloat = true;
            ringPivot.add(cs);
        }
        critShardGeo.dispose();
    }

    const coreOrbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const corePair = makeVolumetricShellPair('hit_impact_core', coreOrbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreOrbGeo.dispose();

    for (let a = 0; a < 2; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rArcInner, L.rArcOuter, 0.08 * S, {
            arcDeg: 118, startDeg: a * 180 + 25, waveCount: 3
        });
        arcGeo.rotateX(Math.PI * 0.5);
        const arcMesh = makeMesh(`hit_energy_arc_${a + 1}`, arcGeo, matVfxArc, false);
        arcMesh.userData.allowFloat = true;
        ringPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSpark, 0)));
    for (let m = 0; m < 4; m++) {
        const ang = (m / 4) * Math.PI * 2 + 0.42;
        const spark = makeMesh(`hit_spark_mote_${m + 1}`, sparkGeo, m % 2 === 0 ? matCoreSolid : matBezel, false);
        spark.position.set(Math.cos(ang) * (L.badgeW * 0.58), Math.sin(ang) * (L.badgeH * 0.62), 0.02 * S);
        spark.rotation.set(0.28, ang, 0.35);
        spark.userData.allowFloat = true;
        billboardPivot.add(spark);
    }
    sparkGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_hit_number_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}