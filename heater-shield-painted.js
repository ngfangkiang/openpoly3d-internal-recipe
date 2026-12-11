// Asset: heater_shield_painted | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Painted medieval heater shield with raised forged rim, 512px heraldry decal, crown energy crest, and sculpted rear arm rigging.
// Pivot: grip-center ([0,0,0] on rear vertical grip bar) | Face: +Z | Rig: handheld_showcase.

export const meta = {
    id: 'heater_shield_painted',
    name: 'Painted Heater Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'heraldic_painted', 'energy_core'],
    sceneTags: ['shield', 'heater_shield', 'medieval', 'paladin', 'knight', 'painted', 'heraldry', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        heraldry: { type: 'select', group: 'style', default: 'lion_crimson', options: ['lion_crimson', 'azure_fleur', 'emerald_stag', 'obsidian_sun'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.54, min: 0.44, max: 0.66, step: 0.04 },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.58, max: 0.86, step: 0.06 },
        hasCornerPlates: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Lion Heater', values: { heraldry: 'lion_crimson', accentColor: '', shieldWidth: 0.54, shieldHeight: 0.72, hasCornerPlates: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ranger Buckler Heater', values: { heraldry: 'emerald_stag', accentColor: '', shieldWidth: 0.44, shieldHeight: 0.58, hasCornerPlates: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Tournament Shield', values: { heraldry: 'obsidian_sun', accentColor: '', shieldWidth: 0.66, shieldHeight: 0.86, hasCornerPlates: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Azure Vigil Shield', values: { heraldry: 'azure_fleur', accentColor: '#00E5FF', shieldWidth: 0.56, shieldHeight: 0.74, hasCornerPlates: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Infantry Heater', values: { heraldry: 'azure_fleur', accentColor: '#FF9E2C', shieldWidth: 0.62, shieldHeight: 0.66, hasCornerPlates: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'golden_vinyl_ranger', 'medieval_knight_helm', 'wooden_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const heraldry = pick(options.heraldry, ['lion_crimson', 'azure_fleur', 'emerald_stag', 'obsidian_sun'], 'lion_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldWidth = clamp(options.shieldWidth, 0.44, 0.66, 0.54);
    const shieldHeight = clamp(options.shieldHeight, 0.58, 0.86, 0.72);
    const hasCornerPlates = options.hasCornerPlates !== undefined ? Boolean(options.hasCornerPlates) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ heraldry, accentColor, shieldWidth, shieldHeight, hasCornerPlates, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: hasCornerPlates ? 'epic' : 'rare' });

    const PALETTES = {
        lion_crimson: {
            paint: '#B8323F', fieldAlt: '#FFF6E5', motif: '#E5B44C',
            rim: '#9AA6B4', brass: '#D4A24C', wood: '#8B5E37', leather: '#5A3A22', cloth: '#8C2733', glow: '#FF9E2C'
        },
        azure_fleur: {
            paint: '#285CA8', fieldAlt: '#EEF5FB', motif: '#E6C25A',
            rim: '#B0BCC9', brass: '#D4A24C', wood: '#7D5432', leather: '#4D3320', cloth: '#224982', glow: '#38B6FF'
        },
        emerald_stag: {
            paint: '#2E764E', fieldAlt: '#F4E8CC', motif: '#DFB654',
            rim: '#828D99', brass: '#C89844', wood: '#8E623A', leather: '#563922', cloth: '#255D3E', glow: '#5CE68A'
        },
        obsidian_sun: {
            paint: '#333A46', fieldAlt: '#525964', motif: '#F0B642',
            rim: '#6C7582', brass: '#DFAA46', wood: '#6E4726', leather: '#3D2718', cloth: '#452834', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[heraldry] || PALETTES.lion_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        w: shieldWidth * S,
        h: shieldHeight * S,
        halfW: shieldWidth * 0.5 * S,
        centerY: -0.025 * S,
        topY: (-0.025 + shieldHeight * 0.48) * S,
        botY: (-0.025 - shieldHeight * 0.52) * S,
        rimW: 0.044 * S,
        zBack: 0.064 * S,
        woodDepth: 0.026 * S,
        faceDepth: 0.016 * S,
        rimDepth: 0.036 * S,
        zWoodCenter: (0.064 + 0.013) * S,
        zFaceCenter: (0.064 + 0.024) * S,
        zFaceFront: (0.064 + 0.032) * S,
        zRimCenter: (0.064 + 0.026) * S,
        zRimFront: (0.064 + 0.044) * S,
        gripLen: 0.165 * S,
        rGrip: 0.019 * S,
        rRivet: 0.010 * S,
        rGem: 0.028 * S,
        hasCornerPlates
    });

    const makeHeaterContour = (hw, topY, botY, crownLift = 0.022 * S) => {
        const span = topY - botY;
        return [
            [0, botY],
            [hw * 0.28, botY + span * 0.10],
            [hw * 0.58, botY + span * 0.26],
            [hw * 0.82, botY + span * 0.46],
            [hw * 0.96, botY + span * 0.68],
            [hw, botY + span * 0.88],
            [hw * 0.97, topY],
            [hw * 0.52, topY + crownLift * 0.72],
            [0, topY + crownLift],
            [-hw * 0.52, topY + crownLift * 0.72],
            [-hw * 0.97, topY],
            [-hw, botY + span * 0.88],
            [-hw * 0.96, botY + span * 0.68],
            [-hw * 0.82, botY + span * 0.46],
            [-hw * 0.58, botY + span * 0.26],
            [-hw * 0.28, botY + span * 0.10]
        ];
    };

    const matPaint = makeMat('mat_shield_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
    });
    const matWood = makeMat('mat_shield_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matRim = makeMat('mat_shield_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_shield_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matCloth = makeMat('mat_shield_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.heraldry] || PALETTES.lion_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_paint) matByName.mat_shield_paint.color.set(p.paint);
        if (matByName.mat_shield_rim) matByName.mat_shield_rim.color.set(p.rim);
        if (matByName.mat_shield_brass) matByName.mat_shield_brass.color.set(p.brass);
        if (matByName.mat_shield_wood) matByName.mat_shield_wood.color.set(p.wood);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_cloth) matByName.mat_shield_cloth.color.set(p.cloth);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.30);
            setNightEmissive(matByName.mat_shield_gem, g, 1.45);
        }
    });

    const outerPts = makeHeaterContour(L.halfW, L.topY, L.botY, 0.022 * S);
    const innerPts = makeHeaterContour(L.halfW - L.rimW, L.topY - L.rimW * 0.88, L.botY + L.rimW * 1.15, 0.016 * S);
    const facePts = makeHeaterContour(L.halfW - L.rimW * 0.72, L.topY - L.rimW * 0.64, L.botY + L.rimW * 0.82, 0.018 * S);

    // Layer 1: Structural Oak Plank Core
    const woodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.woodDepth, 0.006 * S, {
        axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2
    }), 0.08);
    const woodCore = markNamedPart(makeMesh('shield_wood_core', woodGeo, matWood));
    woodCore.position.set(0, 0, L.zWoodCenter);
    animGroup.add(woodCore);
    woodGeo.dispose();

    // Layer 2: Painted Front Face Plate
    const faceGeo = makeBeveledExtrude(facePts, L.faceDepth, 0.004 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    });
    const paintedFace = markNamedPart(makeMesh('shield_painted_face', faceGeo, matPaint));
    paintedFace.position.set(0, 0, L.zFaceCenter);
    animGroup.add(paintedFace);
    faceGeo.dispose();

    // Layer 3: Raised Forged Metal Perimeter Rim (True Hollow Bezel)
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.rimDepth, 0.008 * S, {
        axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2, holes: [innerPts]
    }), 0.16);
    const outerRim = markNamedPart(makeMesh('shield_outer_rim', rimGeo, matRim));
    outerRim.position.set(0, 0, L.zRimCenter);
    animGroup.add(outerRim);
    rimGeo.dispose();

    // High-Resolution 512px Painted Heraldry Canvas Decal on unobstructed +Z face
    const heraldryMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const clipHeater = (pad) => {
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * (0.04 + pad));
            ctx2d.quadraticCurveTo(w * (0.76 - pad), h * (0.05 + pad), w * (0.94 - pad), h * (0.08 + pad));
            ctx2d.quadraticCurveTo(w * (0.95 - pad), h * 0.52, w * 0.5, h * (0.95 - pad));
            ctx2d.quadraticCurveTo(w * (0.05 + pad), h * 0.52, w * (0.06 + pad), h * (0.08 + pad));
            ctx2d.quadraticCurveTo(w * (0.24 + pad), h * (0.05 + pad), w * 0.5, h * (0.04 + pad));
            ctx2d.closePath();
        };

        ctx2d.save();
        clipHeater(0.02);
        ctx2d.clip();

        ctx2d.fillStyle = pal.paint;
        ctx2d.fillRect(0, 0, w, h);

        // Heraldic field division per style
        ctx2d.fillStyle = pal.fieldAlt;
        if (heraldry === 'lion_crimson') {
            ctx2d.fillRect(0, 0, w * 0.5, h * 0.46);
            ctx2d.fillRect(w * 0.5, h * 0.46, w * 0.5, h * 0.54);
        } else if (heraldry === 'azure_fleur') {
            ctx2d.beginPath();
            ctx2d.moveTo(0, h * 0.56);
            ctx2d.lineTo(w * 0.5, h * 0.24);
            ctx2d.lineTo(w, h * 0.56);
            ctx2d.lineTo(w, h * 0.68);
            ctx2d.lineTo(w * 0.5, h * 0.36);
            ctx2d.lineTo(0, h * 0.68);
            ctx2d.closePath();
            ctx2d.fill();
        } else if (heraldry === 'emerald_stag') {
            ctx2d.fillRect(w * 0.42, 0, w * 0.16, h);
            ctx2d.fillRect(0, h * 0.36, w, h * 0.13);
        } else {
            ctx2d.beginPath();
            ctx2d.moveTo(0, 0);
            ctx2d.lineTo(w, h);
            ctx2d.lineTo(w, h * 0.78);
            ctx2d.lineTo(w * 0.22, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }

        // Subtle painted woodgrain texture lines
        ctx2d.strokeStyle = 'rgba(20, 14, 10, 0.08)';
        ctx2d.lineWidth = 3;
        for (let i = 1; i <= 7; i++) {
            const lx = (w / 8) * i;
            ctx2d.beginPath();
            ctx2d.moveTo(lx, 0);
            ctx2d.lineTo(lx, h);
            ctx2d.stroke();
        }

        // Inner gilded heraldic fillet border
        clipHeater(0.065);
        ctx2d.strokeStyle = pal.motif;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();

        // Central painted heraldic emblem
        const cx = w * 0.5;
        const cy = h * 0.44;
        ctx2d.fillStyle = pal.motif;
        ctx2d.strokeStyle = '#2B2118';
        ctx2d.lineWidth = 6;

        if (heraldry === 'obsidian_sun') {
            for (let i = 0; i < 12; i++) {
                const a = (i / 12) * Math.PI * 2;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(a - 0.14) * w * 0.11, cy + Math.sin(a - 0.14) * w * 0.11);
                ctx2d.lineTo(cx + Math.cos(a) * w * 0.24, cy + Math.sin(a) * w * 0.24);
                ctx2d.lineTo(cx + Math.cos(a + 0.14) * w * 0.11, cy + Math.sin(a + 0.14) * w * 0.11);
                ctx2d.closePath();
                ctx2d.fill();
                ctx2d.stroke();
            }
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.stroke();
        } else if (heraldry === 'azure_fleur') {
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy - h * 0.22);
            ctx2d.quadraticCurveTo(cx + w * 0.09, cy - h * 0.06, cx + w * 0.04, cy + h * 0.06);
            ctx2d.lineTo(cx - w * 0.04, cy + h * 0.06);
            ctx2d.quadraticCurveTo(cx - w * 0.09, cy - h * 0.06, cx, cy - h * 0.22);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.stroke();
            for (const sx of [-1, 1]) {
                ctx2d.beginPath();
                ctx2d.moveTo(cx + sx * w * 0.04, cy + h * 0.04);
                ctx2d.quadraticCurveTo(cx + sx * w * 0.20, cy - h * 0.10, cx + sx * w * 0.16, cy + h * 0.07);
                ctx2d.quadraticCurveTo(cx + sx * w * 0.10, cy + h * 0.10, cx + sx * w * 0.03, cy + h * 0.08);
                ctx2d.closePath();
                ctx2d.fill();
                ctx2d.stroke();
            }
            ctx2d.fillRect(cx - w * 0.12, cy + h * 0.05, w * 0.24, h * 0.045);
            ctx2d.strokeRect(cx - w * 0.12, cy + h * 0.05, w * 0.24, h * 0.045);
        } else {
            // Royal crowned diamond crest for crimson lion & emerald stag
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy - h * 0.20);
            ctx2d.lineTo(cx + w * 0.16, cy);
            ctx2d.lineTo(cx, cy + h * 0.22);
            ctx2d.lineTo(cx - w * 0.16, cy);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.stroke();

            ctx2d.fillStyle = pal.paint;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy - h * 0.11);
            ctx2d.lineTo(cx + w * 0.09, cy);
            ctx2d.lineTo(cx, cy + h * 0.12);
            ctx2d.lineTo(cx - w * 0.09, cy);
            ctx2d.closePath();
            ctx2d.fill();

            // Crown bar above emblem
            ctx2d.fillStyle = pal.motif;
            ctx2d.beginPath();
            ctx2d.moveTo(cx - w * 0.12, cy - h * 0.21);
            ctx2d.lineTo(cx - w * 0.14, cy - h * 0.30);
            ctx2d.lineTo(cx - w * 0.06, cy - h * 0.25);
            ctx2d.lineTo(cx, cy - h * 0.32);
            ctx2d.lineTo(cx + w * 0.06, cy - h * 0.25);
            ctx2d.lineTo(cx + w * 0.14, cy - h * 0.30);
            ctx2d.lineTo(cx + w * 0.12, cy - h * 0.21);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.stroke();
        }
        ctx2d.restore();
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.08, transparent: true });

    const innerW = (L.halfW - L.rimW) * 2;
    const innerH = (L.topY - L.rimW * 0.88) - (L.botY + L.rimW * 1.15);
    mountSurfaceDecal('shield_heraldry_decal', paintedFace, heraldryMat, [innerW * 0.90, innerH * 0.90], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Perimeter Domed Brass Rivets along Raised Metal Rim
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rimSampleIdx = [1, 2, 3, 4, 5, 7, 9, 11, 12, 13, 14, 15];
    for (const [idx, ptIdx] of rimSampleIdx.entries()) {
        const op = outerPts[ptIdx];
        const ip = innerPts[ptIdx];
        const rx = (op[0] + ip[0]) * 0.5;
        const ry = (op[1] + ip[1]) * 0.5;
        const riv = makeMesh(`shield_rim_rivet_${idx}`, rivetGeo, matBrass);
        riv.scale.set(1, 1, 0.65);
        riv.position.set(rx, ry, L.zRimFront + 0.002 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Top Crown Crest Bezel + core_pivot Energy Jewel (mounted on top rim, zero decal occlusion)
    const crestY = L.topY + 0.008 * S;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.056 * S, 0.012 * S], [0.044 * S, 0.022 * S], [0.026 * S, 0.020 * S], [0, 0.014 * S]
    ], 8), 0.14);
    const crestBezel = markNamedPart(makeMesh('shield_crest_bezel', bezelGeo, matBrass));
    crestBezel.rotation.x = Math.PI * 0.5;
    crestBezel.position.set(0, crestY, L.zRimFront - 0.004 * S);
    animGroup.add(crestBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crestY, L.zRimFront + 0.018 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = makeMesh('shield_crest_gem', gemGeo, matGem, false);
    gemMesh.scale.set(0.88, 1.12, 0.56);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // Layer 4: Toggleable Forged Corner Plates, Tip Shoe & Flank Clasps (Structure Knob)
    if (L.hasCornerPlates) {
        const cornerDepth = L.rimDepth + 0.014 * S;
        for (const sx of [-1, 1]) {
            const cPts = [
                [sx * (L.halfW - 0.095 * S), L.topY + 0.020 * S],
                [sx * (L.halfW + 0.006 * S), L.topY + 0.006 * S],
                [sx * (L.halfW + 0.006 * S), L.topY - 0.105 * S],
                [sx * (L.halfW - 0.052 * S), L.topY - 0.088 * S],
                [sx * (L.halfW - 0.052 * S), L.topY - 0.036 * S],
                [sx * (L.halfW - 0.095 * S), L.topY - 0.036 * S]
            ];
            if (sx < 0) cPts.reverse();
            const cGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cPts, cornerDepth, 0.006 * S, {
                axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
            }), 0.15);
            const cornerPlate = markNamedPart(makeMesh(`shield_corner_plate_${sx > 0 ? 'l' : 'r'}`, cGeo, matBrass));
            cornerPlate.position.set(0, 0, L.zRimCenter + 0.004 * S);
            animGroup.add(cornerPlate);
            cGeo.dispose();

            const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.034 * S, cornerDepth * 0.92, 0.008 * S, 2, 2.4), 0.12);
            const flankClasp = makeMesh(`shield_flank_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
            flankClasp.position.set(sx * (L.halfW * 0.89), L.botY + L.h * 0.56, L.zRimCenter + 0.004 * S);
            flankClasp.rotation.z = sx * 0.24;
            animGroup.add(flankClasp);
            claspGeo.dispose();
        }

        const tipShoePts = [
            [0, L.botY - 0.010 * S],
            [L.halfW * 0.34, L.botY + L.h * 0.12],
            [L.halfW * 0.22, L.botY + L.h * 0.17],
            [0, L.botY + L.h * 0.09],
            [-L.halfW * 0.22, L.botY + L.h * 0.17],
            [-L.halfW * 0.34, L.botY + L.h * 0.12]
        ];
        const tipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tipShoePts, cornerDepth, 0.006 * S, {
            axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.16);
        const tipShoe = markNamedPart(makeMesh('shield_tip_shoe', tipGeo, matBrass));
        tipShoe.position.set(0, 0, L.zRimCenter + 0.004 * S);
        animGroup.add(tipShoe);
        tipGeo.dispose();
    }

    // Layer 5: Sculpted Rear Arm-Rigging (-Z Face — Grip strictly at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matBrass }, {
        scale: S * 0.78, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'shield_grip_handle'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.014 * S, 0.006 * S, 2, 2.3), 0.10);
    for (const [idx, sy] of [1, -1].entries()) {
        const yEnd = sy * (L.gripLen * 0.48);
        const tag = sy > 0 ? 'top' : 'bot';
        makeStrutBetween(`shield_grip_bracket_${tag}`, [0, yEnd, 0], [0, yEnd, L.zBack + 0.012 * S], [0.011 * S, 0.013 * S], matRim, {
            embed: 0.010 * S, radialSeg: 8, parent: animGroup
        });
        const mountPlate = makeMesh(`shield_grip_plate_${tag}`, plateGeo, matRim);
        mountPlate.position.set(0, yEnd, L.zBack + 0.002 * S);
        animGroup.add(mountPlate);
        if (idx === 0) markNamedPart(mountPlate);
    }
    plateGeo.dispose();

    // Rear Oak & Iron Structural Cross-Battens
    const battenTopGeo = makeRoundedBox(L.w * 0.78, 0.042 * S, 0.016 * S, 0.005 * S, 2, 2.3);
    const battenTop = markNamedPart(makeMesh('shield_rear_batten_top', battenTopGeo, matWood));
    battenTop.position.set(0, L.topY - L.h * 0.22, L.zBack - 0.002 * S);
    animGroup.add(battenTop);
    battenTopGeo.dispose();

    const battenBotGeo = makeRoundedBox(L.w * 0.56, 0.040 * S, 0.016 * S, 0.005 * S, 2, 2.3);
    const battenBot = makeMesh('shield_rear_batten_bot', battenBotGeo, matWood);
    battenBot.position.set(0, L.botY + L.h * 0.28, L.zBack - 0.002 * S);
    animGroup.add(battenBot);
    battenBotGeo.dispose();

    const boltGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const boltPts = [
        [-L.w * 0.30, L.topY - L.h * 0.22], [L.w * 0.30, L.topY - L.h * 0.22],
        [-L.w * 0.20, L.botY + L.h * 0.28], [L.w * 0.20, L.botY + L.h * 0.28]
    ];
    for (const [idx, bp] of boltPts.entries()) {
        const bolt = makeMesh(`shield_rear_bolt_${idx}`, boltGeo, matRim);
        bolt.position.set(bp[0], bp[1], L.zBack - 0.010 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Quilted Forearm Cushion Pad & Arched Leather Forearm Strap (-X rear side)
    const padX = -L.halfW * 0.44;
    const padY = 0.005 * S;
    const padGeo = makeRoundedBox(0.115 * S, 0.21 * S, 0.022 * S, 0.010 * S, 2, 2.5);
    const armPad = markNamedPart(makeMesh('shield_forearm_cushion', padGeo, matCloth));
    armPad.position.set(padX, padY, L.zBack - 0.006 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    const strapPts = [
        [padX, padY + 0.095 * S, L.zBack + 0.004 * S],
        [padX, padY + 0.080 * S, L.zBack - 0.042 * S],
        [padX, padY, L.zBack - 0.072 * S],
        [padX, padY - 0.080 * S, L.zBack - 0.042 * S],
        [padX, padY - 0.095 * S, L.zBack + 0.004 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.018 * S, 14, 8, { profile: 'strap', aspect: 0.28, normalHint: [0, 0, -1] });
    const forearmStrap = markNamedPart(makeMesh('shield_forearm_strap', strapGeo, matLeather));
    animGroup.add(forearmStrap);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.014 * S, 0.005 * S, 2, 2.3), 0.12);
    const buckle = makeMesh('shield_strap_buckle', buckleGeo, matBrass);
    buckle.position.set(padX, padY - 0.042 * S, L.zBack - 0.064 * S);
    buckle.rotation.x = 0.45;
    animGroup.add(buckle);
    buckleGeo.dispose();

    const keeperGeo = makeRoundedBox(0.046 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.2);
    for (const sy of [1, -1]) {
        const keeper = makeMesh(`shield_strap_keeper_${sy > 0 ? 'top' : 'bot'}`, keeperGeo, matRim);
        keeper.position.set(padX, padY + sy * 0.095 * S, L.zBack - 0.004 * S);
        animGroup.add(keeper);
    }
    keeperGeo.dispose();

    // Upper Rear Guige Carry D-Rings + Subtle Asymmetric Skinned Leather Tie
    const dRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const tabGeo = makeRoundedBox(0.026 * S, 0.030 * S, 0.014 * S, 0.004 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rx = sx * (L.halfW * 0.56);
        const ry = L.topY - L.h * 0.16;
        const tab = makeMesh(`shield_dring_mount_${tag}`, tabGeo, matRim);
        tab.position.set(rx, ry, L.zBack - 0.003 * S);
        animGroup.add(tab);
        const ring = makeMesh(`shield_dring_${tag}`, dRingGeo, matBrass);
        ring.position.set(rx, ry - 0.016 * S, L.zBack - 0.010 * S);
        ring.rotation.x = 0.32;
        animGroup.add(ring);
    }
    dRingGeo.dispose();
    tabGeo.dispose();

    const tieAnchorX = L.halfW * 0.56;
    const tieAnchorY = L.topY - L.h * 0.16 - 0.026 * S;
    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [tieAnchorX, tieAnchorY, L.zBack - 0.014 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const leatherTie = makeSkinnedTube('shield_guige_tie', [
        [0, 0, 0], [0.008 * S, -0.058 * S, -0.010 * S], [0.014 * S, -0.125 * S, -0.014 * S]
    ], [0.012 * S, 0.016 * S, 0.006 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of leatherTie.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.centerY, L.zRimFront + 0.020 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}