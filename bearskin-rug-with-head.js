// Asset: bearskin_rug_with_head | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted cabin bearskin floor rug with full-volume bear head, articulated jaw,
// splayed clawed paws, layered plush fur tufts, scalloped felt trim, and lodge crest.

export const meta = {
    id: 'bearskin_rug_with_head',
    name: 'Bearskin Rug with Head',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_rug', 'cabin_decor', 'surface_placement', 'seating_lounge'],
    sceneTags: ['rug', 'bearskin', 'cabin', 'lodge', 'interior', 'fur', 'fireplace', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'grizzly_brown', options: ['grizzly_brown', 'polar_ivory', 'obsidian_black'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        peltSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasFeltBorder: { type: 'boolean', group: 'structure', default: true },
        jawOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Grizzly Lodge Hero',
            values: { colorway: 'grizzly_brown', accentColor: '', peltSpan: 1.00, hasFeltBorder: true, jawOpen: 0.35, nightMode: false, scale: 1.00 }
        },
        compact_min: {
            label: 'Compact Black Bear',
            values: { colorway: 'obsidian_black', accentColor: '', peltSpan: 0.85, hasFeltBorder: false, jawOpen: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Polar Trophy',
            values: { colorway: 'polar_ivory', accentColor: '', peltSpan: 1.20, hasFeltBorder: true, jawOpen: 0.85, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Fireside Hearth Glow',
            values: { colorway: 'grizzly_brown', accentColor: '#FF9E2C', peltSpan: 1.05, hasFeltBorder: true, jawOpen: 0.65, nightMode: true, scale: 1.00 }
        },
        alt_silhouette: {
            label: 'Trimless Polar Pelt',
            values: { colorway: 'polar_ivory', accentColor: '#2F6FD6', peltSpan: 1.10, hasFeltBorder: false, jawOpen: 0.20, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stone_lodge_fireplace', 'rustic_log_armchair', 'antler_chandelier', 'woven_cabin_ottoman'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeCreatureHeadLoft, evalCreatureHeadPoint, buildStylizedEye,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['grizzly_brown', 'polar_ivory', 'obsidian_black'], 'grizzly_brown');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const peltSpan = clamp(options.peltSpan, 0.85, 1.20, 1.0);
    const hasFeltBorder = options.hasFeltBorder !== undefined ? Boolean(options.hasFeltBorder) : true;
    const jawOpen = clamp(options.jawOpen, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, peltSpan, hasFeltBorder, jawOpen, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        grizzly_brown: {
            furPrimary: '#7C4F32', furLight: '#B88961', furDark: '#4D2F1D',
            felt: '#8F2D35', feltPiping: '#D4A24C', leather: '#523420',
            nose: '#231A16', claw: '#E8DEC8', gum: '#A8424B', iris: '#8C4D1E',
            brass: '#D4A24C', glow: '#FF9E2C'
        },
        polar_ivory: {
            furPrimary: '#EAE4D8', furLight: '#FAF6EE', furDark: '#CFC5B4',
            felt: '#26466D', feltPiping: '#C8D4E0', leather: '#5C4A3B',
            nose: '#1E2228', claw: '#D8CEB8', gum: '#B8545E', iris: '#3A5F8A',
            brass: '#C4CDD6', glow: '#78D6FF'
        },
        obsidian_black: {
            furPrimary: '#2D3036', furLight: '#6E5A49', furDark: '#1A1C20',
            felt: '#2E5A3E', feltPiping: '#D4A24C', leather: '#3B281B',
            nose: '#141518', claw: '#E5DCC6', gum: '#A6404A', iris: '#B06A28',
            brass: '#D4A24C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.grizzly_brown;
    const feltHex = resolveHex(accentColor, pal.felt);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        peltSpan,
        hasFeltBorder,
        jawOpen,
        peltHalfW: 0.72 * peltSpan * S,
        peltHalfL: 0.92 * peltSpan * S,
        feltThick: 0.008 * S,
        backingThick: 0.014 * S,
        peltThick: 0.036 * S,
        peltTopY: 0.056 * S,
        pawX: 0.64 * peltSpan * S,
        pawZ: 0.64 * peltSpan * S,
        rPaw: 0.145 * S,
        headZ: 0.74 * peltSpan * S,
        headY: 0.165 * S,
        headLen: 0.44 * S,
        craniumW: 0.34 * S,
        craniumH: 0.28 * S,
        snoutW: 0.165 * S,
        snoutH: 0.145 * S,
        snoutDrop: 0.038 * S,
        rEar: 0.068 * S,
        rEye: 0.022 * S,
        rTag: 0.072 * S
    });

    const matFurPrimary = makeMat('mat_rug_fur_primary', 'primary_surface', {
        color: pal.furPrimary, roughness: 0.88, metalness: 0.02,
        microKind: 'cloth_fold', normalScale: 0.65, aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matFurLight = makeMat('mat_rug_fur_light', 'organic_skin', {
        color: pal.furLight, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', normalScale: 0.55, aoMode: 'warm'
    });
    const matFurDark = makeMat('mat_rug_fur_dark', 'secondary_trim', {
        color: pal.furDark, roughness: 0.86, metalness: 0.02,
        microKind: 'hide_wrinkle', normalScale: 0.60, aoMode: 'warm'
    });
    const matFelt = makeMat('mat_rug_felt', 'cloth_accent', {
        color: feltHex, roughness: 0.90, metalness: 0.0,
        microKind: 'cloth', normalScale: 0.55, aoMode: 'warm'
    });
    const matFeltPiping = makeMat('mat_rug_felt_piping', 'cloth_accent', {
        color: pal.feltPiping, roughness: 0.76, metalness: 0.06,
        microKind: 'cloth', normalScale: 0.45
    });
    const matLeather = makeMat('mat_rug_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.03,
        microKind: 'leather', normalScale: 0.60
    });
    const matNose = makeMat('mat_rug_nose', 'organic_skin', {
        color: pal.nose, roughness: 0.24, metalness: 0.06,
        microKind: 'leather', normalScale: 0.35
    });
    const matClaw = makeMat('mat_rug_claw', 'organic_skin', {
        color: pal.claw, roughness: 0.34, metalness: 0.04,
        microKind: 'horn_bone', normalScale: 0.35
    });
    const matGum = makeMat('mat_rug_gum', 'organic_skin', {
        color: pal.gum, roughness: 0.32, metalness: 0.02
    });
    const matBrass = makeMat('mat_rug_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_rug_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    const tagDecalMat = makeCanvasDecal('mat_rug_lodge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#3B2618';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.038;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([w * 0.03, w * 0.025]);
        ctx.lineWidth = w * 0.015;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.76, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#E6C27A';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.42);
        ctx.lineTo(cx - rad * 0.24, cy + rad * 0.04);
        ctx.lineTo(cx + rad * 0.24, cy + rad * 0.04);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(cx - rad * 0.05, cy + rad * 0.04, rad * 0.10, rad * 0.14);
        ctx.fillStyle = '#FFF3D6';
        ctx.font = `bold ${Math.round(w * 0.11)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LODGE', cx, cy + rad * 0.38, rad * 1.15);
    }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.grizzly_brown;
        const fHex = rHex(applied.accentColor, p.felt);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rug_fur_primary) matByName.mat_rug_fur_primary.color.set(p.furPrimary);
        if (matByName.mat_rug_fur_light) matByName.mat_rug_fur_light.color.set(p.furLight);
        if (matByName.mat_rug_fur_dark) matByName.mat_rug_fur_dark.color.set(p.furDark);
        if (matByName.mat_rug_felt) matByName.mat_rug_felt.color.set(fHex);
        if (matByName.mat_rug_felt_piping) matByName.mat_rug_felt_piping.color.set(p.feltPiping);
        if (matByName.mat_rug_leather) matByName.mat_rug_leather.color.set(p.leather);
        if (matByName.mat_rug_nose) matByName.mat_rug_nose.color.set(p.nose);
        if (matByName.mat_rug_claw) matByName.mat_rug_claw.color.set(p.claw);
        if (matByName.mat_rug_brass) matByName.mat_rug_brass.color.set(p.brass);
        if (matByName.mat_rug_ember) {
            matByName.mat_rug_ember.color.set(gHex);
            setDayEmissive(matByName.mat_rug_ember, gHex, 0.12);
            setNightEmissive(matByName.mat_rug_ember, gHex, 1.40);
        }
    });

    const peltGroup = makeGroup('rug_pelt_group');
    animGroup.add(peltGroup);

    const buildHideOutline = (expand = 0, scalloped = false) => {
        const w = L.peltHalfW + expand;
        const l = L.peltHalfL + expand;
        const basePts = [
            [0.0, l * 0.86],
            [w * 0.24, l * 0.78],
            [w * 0.56, l * 0.88],
            [w * 0.90, l * 0.74],
            [w * 0.98, l * 0.52],
            [w * 0.74, l * 0.32],
            [w * 0.58, l * 0.12],
            [w * 0.56, -l * 0.12],
            [w * 0.74, -l * 0.32],
            [w * 0.98, -l * 0.52],
            [w * 0.90, -l * 0.74],
            [w * 0.56, -l * 0.88],
            [w * 0.24, -l * 0.78],
            [0.0, -l * 0.86],
            [-w * 0.24, -l * 0.78],
            [-w * 0.56, -l * 0.88],
            [-w * 0.90, -l * 0.74],
            [-w * 0.98, -l * 0.52],
            [-w * 0.74, -l * 0.32],
            [-w * 0.58, -l * 0.12],
            [-w * 0.56, l * 0.12],
            [-w * 0.74, l * 0.32],
            [-w * 0.98, l * 0.52],
            [-w * 0.90, l * 0.74],
            [-w * 0.56, l * 0.88],
            [-w * 0.24, l * 0.78]
        ];
        if (!scalloped) return basePts;
        const out = [];
        for (let i = 0; i < basePts.length; i++) {
            const p0 = basePts[i];
            const p1 = basePts[(i + 1) % basePts.length];
            out.push(p0);
            const mx = (p0[0] + p1[0]) * 0.5;
            const mz = (p0[1] + p1[1]) * 0.5;
            const len = Math.hypot(mx, mz) || 1;
            out.push([mx + (mx / len) * 0.022 * S, mz + (mz / len) * 0.022 * S]);
        }
        return out;
    };

    if (L.hasFeltBorder) {
        const feltGeo = makeBeveledExtrude(buildHideOutline(0.068 * S, true), L.feltThick, 0.004 * S, {
            axis: 'y', cornerRadius: 0.025 * S, cornerSegments: 2, bevelSegments: 1, smoothBevel: true
        });
        const feltMesh = markNamedPart(makeMesh('rug_felt_border', feltGeo, matFelt));
        feltMesh.position.set(0, L.feltThick * 0.5, 0);
        peltGroup.add(feltMesh);

        const pipingGeo = makeBeveledExtrude(buildHideOutline(0.036 * S, false), 0.008 * S, 0.003 * S, {
            axis: 'y', cornerRadius: 0.045 * S, cornerSegments: 2, bevelSegments: 1, smoothBevel: true
        });
        const pipingMesh = markNamedPart(makeMesh('rug_felt_piping', pipingGeo, matFeltPiping));
        pipingMesh.position.set(0, L.feltThick + 0.004 * S, 0);
        peltGroup.add(pipingMesh);
    }

    const backY = L.hasFeltBorder ? L.feltThick : 0;
    const backingGeo = makeBeveledExtrude(buildHideOutline(0.012 * S, false), L.backingThick, 0.005 * S, {
        axis: 'y', cornerRadius: 0.055 * S, cornerSegments: 2, bevelSegments: 1, smoothBevel: true
    });
    const backingMesh = markNamedPart(makeMesh('rug_leather_backing', backingGeo, matLeather));
    backingMesh.position.set(0, backY + L.backingThick * 0.5, 0);
    peltGroup.add(backingMesh);

    const peltGeo = makeBeveledExtrude(buildHideOutline(0, false), L.peltThick, 0.014 * S, {
        axis: 'y', cornerRadius: 0.065 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
    });
    const peltMesh = markNamedPart(makeMesh('rug_pelt_body', peltGeo, matFurPrimary));
    peltMesh.position.set(0, backY + L.backingThick + L.peltThick * 0.5 - 0.004 * S, 0);
    peltGroup.add(peltMesh);

    const dorsalY = backY + L.backingThick + L.peltThick - 0.004 * S;

    const shoulderMound = makeMesh('rug_shoulder_mound', makeSmoothBlob(0.24 * S, {
        wSeg: 14, hSeg: 10, amp: 0.05, freq: 3.2, scaleX: 1.55 * peltSpan, scaleY: 0.24, scaleZ: 1.25 * peltSpan, seed: 11
    }), matFurPrimary);
    shoulderMound.position.set(0, dorsalY + 0.006 * S, 0.28 * L.peltHalfL);
    peltGroup.add(shoulderMound);

    const haunchMound = makeMesh('rug_haunch_mound', makeSmoothBlob(0.23 * S, {
        wSeg: 14, hSeg: 10, amp: 0.05, freq: 3.4, scaleX: 1.50 * peltSpan, scaleY: 0.22, scaleZ: 1.30 * peltSpan, seed: 17
    }), matFurPrimary);
    haunchMound.position.set(0, dorsalY + 0.004 * S, -0.30 * L.peltHalfL);
    peltGroup.add(haunchMound);

    const spineStripe = markNamedPart(makeMesh('rug_dorsal_spine', makeSmoothBlob(0.18 * S, {
        wSeg: 14, hSeg: 10, amp: 0.06, freq: 4.0, scaleX: 0.85 * peltSpan, scaleY: 0.16, scaleZ: 3.25 * peltSpan, seed: 23
    }), matFurDark));
    spineStripe.position.set(0, dorsalY + 0.014 * S, -0.04 * L.peltHalfL);
    peltGroup.add(spineStripe);

    const tuftCoords = [
        [-0.30 * L.peltHalfW, 0.36 * L.peltHalfL, 0.14, 1.3, 0.85, 31],
        [0.30 * L.peltHalfW, 0.34 * L.peltHalfL, 0.14, 1.3, 0.85, 37],
        [-0.36 * L.peltHalfW, 0.02 * L.peltHalfL, 0.13, 1.15, 1.25, 41],
        [0.36 * L.peltHalfW, -0.02 * L.peltHalfL, 0.13, 1.15, 1.25, 43],
        [-0.32 * L.peltHalfW, -0.38 * L.peltHalfL, 0.14, 1.25, 0.95, 47],
        [0.32 * L.peltHalfW, -0.36 * L.peltHalfL, 0.14, 1.25, 0.95, 53]
    ];
    for (let i = 0; i < tuftCoords.length; i++) {
        const [tx, tz, rad, sx, sz, sd] = tuftCoords[i];
        const tuft = makeMesh(`rug_fur_tuft_${i + 1}`, makeSmoothBlob(rad * S, {
            wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.6, scaleX: sx, scaleY: 0.22, scaleZ: sz, seed: sd
        }), i % 2 === 0 ? matFurPrimary : matFurLight);
        tuft.position.set(tx, dorsalY + 0.005 * S, tz);
        tuft.rotation.y = (rand() - 0.5) * 0.35;
        peltGroup.add(tuft);
    }

    const tailBase = markNamedPart(makeMesh('rug_bear_tail', makeSmoothBlob(0.085 * S, {
        wSeg: 12, hSeg: 10, amp: 0.08, freq: 3.5, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.15, seed: 59
    }), matFurDark));
    tailBase.position.set(0, dorsalY + 0.024 * S, -L.peltHalfL * 0.82);
    tailBase.rotation.set(-0.18, (rand() - 0.5) * 0.12, 0);
    peltGroup.add(tailBase);

    const tailTip = makeMesh('rug_bear_tail_tip', makeSmoothBlob(0.055 * S, {
        wSeg: 10, hSeg: 8, amp: 0.07, freq: 4.0, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.10, seed: 61
    }), matFurLight);
    tailTip.position.set(0, dorsalY + 0.036 * S, -L.peltHalfL * 0.89);
    peltGroup.add(tailTip);

    const pawConfigs = [
        { tag: 'fl', sx: 1, sz: 1, yaw: 0.62 },
        { tag: 'fr', sx: -1, sz: 1, yaw: -0.62 },
        { tag: 'rl', sx: 1, sz: -1, yaw: Math.PI - 0.60 },
        { tag: 'rr', sx: -1, sz: -1, yaw: -(Math.PI - 0.60) }
    ];
    for (const cfg of pawConfigs) {
        const px = cfg.sx * L.pawX;
        const pz = cfg.sz * L.pawZ;
        const pawGrp = makeGroup(`paw_${cfg.tag}_group`);
        pawGrp.position.set(px, dorsalY - 0.004 * S, pz);
        pawGrp.rotation.y = cfg.yaw;
        peltGroup.add(pawGrp);

        const pawPad = markNamedPart(makeMesh(`rug_paw_${cfg.tag}`, makeSmoothBlob(L.rPaw, {
            wSeg: 12, hSeg: 10, amp: 0.05, freq: 3.2, scaleX: 1.02, scaleY: 0.44, scaleZ: 1.18, seed: 70 + cfg.sx * 3 + cfg.sz
        }), matFurDark));
        pawPad.position.set(0, 0.022 * S, 0.02 * S);
        pawGrp.add(pawPad);

        const wristTuft = makeMesh(`rug_wrist_tuft_${cfg.tag}`, makeSmoothBlob(L.rPaw * 0.78, {
            wSeg: 10, hSeg: 8, amp: 0.07, freq: 3.5, scaleX: 1.15, scaleY: 0.36, scaleZ: 0.88, seed: 83 + cfg.sx
        }), matFurPrimary);
        wristTuft.position.set(0, 0.024 * S, -0.095 * S);
        pawGrp.add(wristTuft);

        for (let c = 0; c < 5; c++) {
            const frac = (c - 2) / 2;
            const ang = frac * 0.52;
            const cx = Math.sin(ang) * L.rPaw * 0.76;
            const cz = 0.02 * S + Math.cos(ang) * L.rPaw * 0.88;
            const clawPts = [
                [0, 0.012 * S, -0.018 * S],
                [0, 0.018 * S, 0.028 * S],
                [0, 0.006 * S, 0.068 * S],
                [0, -0.012 * S, 0.092 * S]
            ];
            const clawGeo = makeTaperedTube(clawPts, [0.014 * S, 0.012 * S, 0.007 * S, 0.002 * S], 6, 6, { capEnds: true });
            const claw = makeMesh(`rug_claw_${cfg.tag}_${c + 1}`, clawGeo, matClaw);
            claw.position.set(cx, 0.016 * S, cz);
            claw.rotation.y = ang;
            pawGrp.add(claw);
        }
    }

    const headGroup = makeGroup('bear_head_group');
    animGroup.add(headGroup);

    const neckRuff = markNamedPart(makeMesh('bear_neck_ruff', makeSmoothBlob(0.22 * S, {
        wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.6, scaleX: 1.24, scaleY: 0.68, scaleZ: 0.96, seed: 97
    }), matFurDark));
    neckRuff.position.set(0, dorsalY + 0.082 * S, L.headZ - 0.13 * S);
    headGroup.add(neckRuff);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheekRuff = makeMesh(`bear_neck_ruff_${tag}`, makeSmoothBlob(0.135 * S, {
            wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.8, scaleX: 1.05, scaleY: 0.75, scaleZ: 1.10, seed: 101 + sgn * 4
        }), matFurPrimary);
        cheekRuff.position.set(sgn * 0.165 * S, dorsalY + 0.075 * S, L.headZ - 0.05 * S);
        headGroup.add(cheekRuff);
    }

    const headSpec = {
        headProfile: 'default',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: L.snoutDrop,
        browRidge: 0.14,
        orbitIndent: 0.10,
        cheekboneFlare: 0.18,
        cheekFullness: 0.24,
        snoutProtrude: 0.16
    };

    const headHost = makeGroup('bear_cranium_host');
    headHost.position.set(0, L.headY, L.headZ);
    headGroup.add(headHost);

    const craniumGeo = makeCreatureHeadLoft(headSpec);
    const craniumMesh = markNamedPart(makeMesh('bear_head_cranium', craniumGeo, matFurPrimary));
    headHost.add(craniumMesh);

    const muzzleBridge = makeMesh('bear_muzzle_bridge', makeSmoothBlob(0.085 * S, {
        wSeg: 12, hSeg: 10, amp: 0.04, freq: 3.0, scaleX: 1.05, scaleY: 0.82, scaleZ: 1.38, seed: 109
    }), matFurLight);
    muzzleBridge.position.set(0, -0.012 * S, L.headLen * 0.58);
    headHost.add(muzzleBridge);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`bear_cheek_${tag}`, makeSmoothBlob(0.095 * S, {
            wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.4, scaleX: 0.92, scaleY: 0.82, scaleZ: 1.05, seed: 113 + sgn * 2
        }), matFurPrimary);
        cheek.position.set(sgn * 0.145 * S, -0.025 * S, L.headLen * 0.18);
        headHost.add(cheek);

        const earPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 46, -0.012 * S);
        const earOuter = markNamedPart(makeMesh(`bear_ear_${tag}`, makeSmoothBlob(L.rEar, {
            wSeg: 12, hSeg: 10, amp: 0.04, freq: 3.0, scaleX: 1.0, scaleY: 1.02, scaleZ: 0.54, seed: 127 + sgn
        }), matFurDark));
        earOuter.position.set(earPt[0], earPt[1] + 0.022 * S, earPt[2]);
        earOuter.rotation.set(-0.14, sgn * 0.34, -sgn * 0.28);
        headHost.add(earOuter);

        const earInner = makeMesh(`bear_ear_inner_${tag}`, makeSmoothBlob(L.rEar * 0.58, {
            wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.8, scaleX: 0.92, scaleY: 0.92, scaleZ: 0.42, seed: 131 + sgn
        }), matFurLight);
        earInner.position.set(earPt[0] + sgn * 0.004 * S, earPt[1] + 0.020 * S, earPt[2] + 0.022 * S);
        earInner.rotation.set(-0.14, sgn * 0.34, -sgn * 0.28);
        headHost.add(earInner);

        const eyePt = evalCreatureHeadPoint(headSpec, 0.54, sgn * 50, -0.004 * S);
        const eyeRes = buildStylizedEye(`bear_eye_${tag}`, {
            radius: L.rEye,
            irisColor: pal.iris,
            scleraColor: '#F5EFE6',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            depthScale: 0.68,
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.furDark,
            skinMat: matFurDark
        });
        eyeRes.group.position.set(eyePt[0], eyePt[1] + 0.006 * S, eyePt[2] + 0.012 * S);
        eyeRes.group.rotation.y = sgn * 0.38;
        headHost.add(eyeRes.group);

        const brow = makeMesh(`bear_brow_${tag}`, makeSmoothBlob(0.036 * S, {
            wSeg: 8, hSeg: 6, amp: 0.05, freq: 3.0, scaleX: 1.45, scaleY: 0.52, scaleZ: 0.72, seed: 139 + sgn
        }), matFurDark);
        brow.position.set(eyePt[0] - sgn * 0.006 * S, eyePt[1] + 0.034 * S, eyePt[2] + 0.018 * S);
        brow.rotation.set(0.12, sgn * 0.32, sgn * 0.18);
        headHost.add(brow);
    }

    const nosePt = evalCreatureHeadPoint(headSpec, 0.97, 8, 0.004 * S);
    const noseMesh = markNamedPart(makeMesh('bear_nose', makeRoundedBox(0.095 * S, 0.068 * S, 0.064 * S, 0.024 * S, 2, 2.25, 1.18), matNose));
    noseMesh.position.set(0, nosePt[1] + 0.008 * S, nosePt[2] + 0.014 * S);
    headHost.add(noseMesh);

    const upperLip = makeMesh('bear_upper_lip', makeSmoothBlob(0.062 * S, {
        wSeg: 10, hSeg: 8, amp: 0.04, freq: 3.0, scaleX: 1.32, scaleY: 0.52, scaleZ: 1.05, seed: 149
    }), matFurLight);
    upperLip.position.set(0, nosePt[1] - 0.034 * S, nosePt[2] - 0.036 * S);
    headHost.add(upperLip);

    const upperGum = makeMesh('bear_upper_gum', makeRoundedBox(0.115 * S, 0.022 * S, 0.125 * S, 0.008 * S, 1, 2.4), matGum);
    upperGum.position.set(0, -0.052 * S, L.headLen * 0.54);
    headHost.add(upperGum);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fangGeo = makeTaperedTube([
            [0, 0.008 * S, 0],
            [0, -0.016 * S, 0.004 * S],
            [0, -0.036 * S, 0.001 * S]
        ], [0.010 * S, 0.007 * S, 0.0018 * S], 5, 6, { capEnds: true });
        const upperFang = makeMesh(`bear_fang_upper_${tag}`, fangGeo, matClaw);
        upperFang.position.set(sgn * 0.038 * S, -0.056 * S, L.headLen * 0.68);
        headHost.add(upperFang);
    }

    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headHost, [0, -0.064 * S, L.headLen * 0.22], {
        role: 'jaw_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 32] }, defaultOpenRatio: L.jawOpen
    }));
    const jawOff = makeOffsetGroup(jawPivot, 'jaw_open_offset', { rot: [L.jawOpen * 0.44, 0, 0] });

    const lowerJaw = markNamedPart(makeMesh('bear_lower_jaw', makeSmoothBlob(0.088 * S, {
        wSeg: 12, hSeg: 10, amp: 0.04, freq: 3.0, scaleX: 1.05, scaleY: 0.56, scaleZ: 1.55, seed: 157
    }), matFurDark));
    lowerJaw.position.set(0, -0.024 * S, L.headLen * 0.24);
    jawOff.add(lowerJaw);

    const chinFur = makeMesh('bear_chin_fur', makeSmoothBlob(0.062 * S, {
        wSeg: 10, hSeg: 8, amp: 0.05, freq: 3.2, scaleX: 0.96, scaleY: 0.58, scaleZ: 1.10, seed: 163
    }), matFurLight);
    chinFur.position.set(0, -0.032 * S, L.headLen * 0.42);
    jawOff.add(chinFur);

    const tongueMesh = markNamedPart(makeMesh('bear_tongue', makeRoundedBox(0.082 * S, 0.020 * S, 0.135 * S, 0.009 * S, 2, 2.2), matGum));
    tongueMesh.position.set(0, 0.006 * S, L.headLen * 0.30);
    tongueMesh.rotation.x = 0.08;
    jawOff.add(tongueMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lowFangGeo = makeTaperedTube([
            [0, -0.006 * S, 0],
            [0, 0.015 * S, 0.003 * S],
            [0, 0.030 * S, -0.001 * S]
        ], [0.0085 * S, 0.006 * S, 0.0016 * S], 5, 6, { capEnds: true });
        const lowFang = makeMesh(`bear_fang_lower_${tag}`, lowFangGeo, matClaw);
        lowFang.position.set(sgn * 0.030 * S, 0.006 * S, L.headLen * 0.44);
        jawOff.add(lowFang);
    }

    const tagX = -0.34 * L.peltHalfW;
    const tagZ = -0.68 * L.peltHalfL;
    const tagGeo = makeLatheProfile([
        [0, 0],
        [L.rTag, 0],
        [L.rTag * 0.96, 0.010 * S],
        [L.rTag * 0.86, 0.014 * S],
        [0, 0.014 * S]
    ], 16);
    const lodgeTag = markNamedPart(makeMesh('rug_lodge_medallion', bakeConvexEdgeHighlight(tagGeo), matBrass));
    lodgeTag.position.set(tagX, dorsalY + 0.002 * S, tagZ);
    lodgeTag.rotation.y = 0.24;
    peltGroup.add(lodgeTag);

    mountSurfaceDecal('rug_lodge_decal', lodgeTag, tagDecalMat, [L.rTag * 1.62, L.rTag * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const emberGem = makeMesh('rug_hearth_ember_stud', makeSmoothBlob(0.014 * S, {
        wSeg: 8, hSeg: 6, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 173
    }), matEmber, false);
    emberGem.position.set(tagX + L.rTag * 0.56, dorsalY + 0.015 * S, tagZ + L.rTag * 0.48);
    peltGroup.add(emberGem);

    addSocket('seat_point', animGroup, [0, dorsalY + 0.025 * S, -0.06 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('tabletop_center', animGroup, [0, dorsalY + 0.025 * S, -0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(peltGroup, { name: 'col_rug_pelt', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(headGroup, { name: 'col_rug_head', type: 'box', parentNode: animGroup, layer: 'prop' });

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